import { areaCover } from './area-cover.js';
const clone = (x) => JSON.parse(JSON.stringify(x));
const normalize = (x) =>
  String(x || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase();
class Model {
  constructor(seed) {
    this.state = clone(seed);
    for (const lesson of this.state.lessons) {
      lesson.done = !!lesson.done;
      lesson.review = !!lesson.review;
      lesson.finishMaterial = !!lesson.finishMaterial;
      lesson.completedAt = lesson.done ? lesson.completedAt || null : null;
    }
  }
  all() {
    return [...this.state.areas, ...this.state.topics, ...this.state.lessons];
  }
  get(id) {
    return this.all().find((x) => x.id === id);
  }
  chain(id) {
    const list = [],
      seen = new Set();
    let item = this.get(id);
    while (item && !seen.has(item.id)) {
      seen.add(item.id);
      list.unshift(item);
      item = this.get(item.parent);
    }
    return list;
  }
  area(id) {
    return this.chain(id)[0];
  }
  active(id) {
    return !!this.get(id) && this.chain(id).every((x) => !x.archived);
  }
  path(id) {
    return this.chain(id)
      .map((x) => x.name)
      .join(' / ');
  }
  topics(parent, archived = false) {
    return this.state.topics.filter(
      (x) => x.parent === parent && (archived || this.active(x.id)),
    );
  }
  lessons(parent) {
    return this.state.lessons.filter(
      (x) => x.parent === parent && this.active(x.id),
    );
  }
  descendants(id) {
    return this.state.topics.filter(
      (x) => x.id !== id && this.chain(x.id).some((p) => p.id === id),
    );
  }
  scope(id) {
    return this.state.lessons.filter(
      (x) => this.active(x.id) && this.chain(x.id).some((p) => p.id === id),
    );
  }
  projects(id) {
    return this.state.projects.filter(
      (x) =>
        !x.archived &&
        this.active(x.parent) &&
        this.chain(x.parent).some((p) => p.id === id),
    );
  }
  stats(id) {
    const rows = this.scope(id),
      done = rows.filter((x) => x.done).length;
    return {
      total: rows.length,
      done,
      percent: rows.length ? Math.round((done / rows.length) * 1000) / 10 : 0,
      status:
        !rows.length || !done
          ? 'Pendente'
          : done === rows.length
            ? 'Concluído'
            : 'Fazendo',
    };
  }
  siblings(id) {
    const item = this.get(id);
    if (!item) return [];
    if (item.kind === 'area')
      return this.state.areas.filter((x) => this.active(x.id));
    return (
      item.kind === 'lesson' ? this.state.lessons : this.state.topics
    ).filter((x) => x.parent === item.parent && this.active(x.id));
  }
  validateName(name) {
    const result = String(name || '').trim();
    if (!result) throw new Error('Informe um nome para continuar.');
    return result;
  }
  prepare(kind, fields) {
    if (!['area', 'topic', 'lesson'].includes(kind))
      throw new Error('Tipo de registro inválido.');
    const result = { name: this.validateName(fields.name) };
    const allowed =
      kind === 'area'
        ? ['description', 'coverImage']
        : kind === 'topic'
          ? ['level', 'summary', 'expected']
          : ['description', 'source', 'sourceUrl'];
    for (const key of allowed)
      if (fields[key] !== undefined) result[key] = String(fields[key]).trim();
    if (
      kind === 'area' &&
      result.coverImage !== undefined &&
      result.coverImage &&
      !areaCover(result.coverImage)
    )
      throw new Error(
        'Importe uma imagem JPG, PNG ou WebP válida para a capa.',
      );
    if (
      result.level &&
      !['Básico', 'Intermediário', 'Avançado'].includes(result.level)
    )
      throw new Error('Selecione um nível válido.');
    const validateUrl = (raw) => {
      if (!raw) return '';
      let url;
      try {
        url = new URL(raw);
      } catch (_) {
        throw new Error(
          'Informe um link completo, começando com https:// ou http://.',
        );
      }
      if (!['http:', 'https:'].includes(url.protocol))
        throw new Error('Use somente links HTTP ou HTTPS.');
      return raw;
    };
    if (kind === 'lesson') {
      if (result.sourceUrl !== undefined)
        result.sourceUrl = validateUrl(result.sourceUrl);
      if (fields.links !== undefined)
        result.links = fields.links
          .filter((x) => x.label?.trim() || x.url?.trim())
          .map((x) => {
            if (!x.url?.trim())
              throw new Error(
                'Preencha o endereço do material complementar ou remova a linha.',
              );
            return {
              label: String(x.label || 'Material complementar').trim(),
              url: validateUrl(String(x.url).trim()),
            };
          });
    }
    return result;
  }
  create(kind, parent, fields) {
    const prepared = this.prepare(kind, fields),
      name = prepared.name;
    if (kind !== 'area') {
      const owner = this.get(parent);
      if (
        !owner ||
        !this.active(parent) ||
        !['area', 'topic'].includes(owner.kind) ||
        (kind === 'lesson' && owner.kind !== 'topic')
      )
        throw new Error('Escolha um agrupamento ativo.');
    }
    const id =
      kind +
      '-' +
      Date.now().toString(36) +
      '-' +
      Math.random().toString(36).slice(2, 7);
    const item = { id, kind, name, archived: false };
    if (kind === 'area') {
      item.description = fields.description || '';
      item.color = fields.color || 'emerald';
      this.state.areas.push(item);
    } else if (kind === 'topic') {
      Object.assign(item, {
        parent,
        level: fields.level || '',
        summary: fields.summary || '',
        expected: fields.expected || '',
        source: '',
      });
      this.state.topics.push(item);
    } else {
      Object.assign(item, {
        parent,
        done: false,
        review: false,
        finishMaterial: false,
        completedAt: null,
        source: '',
      });
      this.state.lessons.push(item);
    }
    Object.assign(item, prepared);
    return item;
  }
  edit(id, fields) {
    const item = this.get(id);
    if (!item || !this.active(id))
      throw new Error('Restaure este registro antes de editá-lo.');
    Object.assign(item, this.prepare(item.kind, fields));
    return item;
  }
  removeArea(id) {
    const item = this.get(id);
    if (item?.kind !== 'area' || !this.active(id))
      throw new Error('Escolha uma área ativa para excluir.');
    const ids = new Set(
      this.all()
        .filter((x) => this.chain(x.id).some((parent) => parent.id === id))
        .map((x) => x.id),
    );
    this.state.areas = this.state.areas.filter((x) => !ids.has(x.id));
    this.state.topics = this.state.topics.filter((x) => !ids.has(x.id));
    this.state.lessons = this.state.lessons.filter((x) => !ids.has(x.id));
    this.state.projects = this.state.projects.filter((x) => !ids.has(x.parent));
    this.state.events = this.state.events.filter((x) => !ids.has(x.target));
    return item;
  }
  place(id, targetId, position = 'before') {
    const item = this.get(id),
      target = this.get(targetId);
    if (
      !item ||
      !target ||
      !this.active(id) ||
      !this.active(targetId) ||
      item.kind !== target.kind ||
      item.parent !== target.parent ||
      !['before', 'after'].includes(position)
    )
      throw new Error('Reordene apenas registros do mesmo agrupamento.');
    if (id === targetId) return item;
    const list =
      item.kind === 'area'
        ? this.state.areas
        : item.kind === 'lesson'
          ? this.state.lessons
          : this.state.topics;
    list.splice(list.indexOf(item), 1);
    list.splice(list.indexOf(target) + (position === 'after' ? 1 : 0), 0, item);
    return item;
  }
  destinations(id) {
    const item = this.get(id);
    if (!item || item.kind === 'area' || !this.active(id)) return [];
    return [...this.state.areas, ...this.state.topics].filter(
      (target) =>
        this.active(target.id) &&
        this.area(target.id)?.id === this.area(id)?.id &&
        target.id !== id &&
        !this.chain(target.id).some((x) => x.id === id) &&
        (item.kind !== 'lesson' || target.kind === 'topic'),
    );
  }
  move(id, parent) {
    const item = this.get(id);
    if (!this.destinations(id).some((x) => x.id === parent))
      throw new Error(
        'O destino deve estar ativo, na mesma área e fora do próprio ramo.',
      );
    if (item.parent === parent) return item;
    const list =
      item.kind === 'lesson' ? this.state.lessons : this.state.topics;
    list.splice(list.indexOf(item), 1);
    item.parent = parent;
    list.push(item);
    return item;
  }
  reorder(id, offset) {
    const item = this.get(id),
      siblings = this.siblings(id),
      at = siblings.findIndex((x) => x.id === id),
      next = at + offset;
    if (
      !item ||
      at < 0 ||
      next < 0 ||
      next >= siblings.length ||
      ![-1, 1].includes(offset)
    )
      return false;
    const list =
      item.kind === 'area'
        ? this.state.areas
        : item.kind === 'lesson'
          ? this.state.lessons
          : this.state.topics;
    const a = list.indexOf(item),
      b = list.indexOf(siblings[next]);
    [list[a], list[b]] = [list[b], list[a]];
    return true;
  }
  archive(id) {
    const item = this.get(id);
    if (!item || !this.active(id))
      throw new Error('Este registro já está fora do percurso ativo.');
    item.archived = true;
    item.archivedAt = new Date().toISOString();
    this.state.events.push({
      id: 'e-' + Math.random().toString(36).slice(2),
      target: id,
      action: 'Arquivado',
      date: item.archivedAt,
    });
    return item;
  }
  blocker(id) {
    return this.chain(id)
      .slice(0, -1)
      .find((x) => x.archived);
  }
  restore(id) {
    const item = this.get(id),
      blocker = this.blocker(id);
    if (!item || !item.archived)
      throw new Error('Este item não tem arquivamento próprio.');
    if (blocker) throw new Error('Restaure primeiro: ' + blocker.name + '.');
    item.archived = false;
    this.state.events.push({
      id: 'e-' + Math.random().toString(36).slice(2),
      target: id,
      action: 'Restaurado',
      date: new Date().toISOString(),
    });
    return item;
  }
  filter(rows, filters = {}) {
    return rows.filter(
      (x) =>
        (!filters.query ||
          normalize(x.name + ' ' + this.path(x.id)).includes(
            normalize(filters.query),
          )) &&
        (!filters.level || x.level === filters.level) &&
        (!filters.kind || x.kind === filters.kind) &&
        (!filters.area || this.area(x.id)?.id === filters.area) &&
        (!filters.status || this.stats(x.id).status === filters.status),
    );
  }
  search(query) {
    return this.filter(
      this.all().filter((x) => this.active(x.id)),
      { query },
    ).slice(0, 60);
  }
  studyOrder(scopeId) {
    const scope = this.get(scopeId);
    if (
      !scope ||
      !this.active(scopeId) ||
      !['area', 'topic'].includes(scope.kind)
    )
      return [];
    const result = [],
      seen = new Set();
    const visit = (id) => {
      if (seen.has(id) || !this.active(id)) return;
      seen.add(id);
      if (this.get(id)?.kind === 'topic') result.push(...this.lessons(id));
      for (const topic of this.topics(id)) visit(topic.id);
    };
    visit(scopeId);
    return result;
  }
  nextPending(areaId) {
    return this.studyOrder(areaId).find((x) => !x.done) || null;
  }
  studyLessons(areaId = '') {
    return areaId
      ? this.studyOrder(areaId)
      : this.state.areas
          .filter((x) => this.active(x.id))
          .flatMap((x) => this.studyOrder(x.id));
  }
  setCompletion(id, done) {
    const lesson = this.get(id);
    if (lesson?.kind !== 'lesson' || !this.active(id))
      throw new Error('Abra uma aula ativa para alterar sua conclusão.');
    if (lesson.done === !!done) return lesson;
    const date = new Date().toISOString();
    lesson.done = !!done;
    lesson.completedAt = done ? date : null;
    this.state.events.push({
      id: 'e-' + Math.random().toString(36).slice(2),
      target: id,
      action: done ? 'Concluída' : 'Conclusão desmarcada',
      date,
    });
    return lesson;
  }
  setStudyFlag(id, flag, value) {
    const lesson = this.get(id);
    if (
      lesson?.kind !== 'lesson' ||
      !this.active(id) ||
      !['review', 'finishMaterial'].includes(flag)
    )
      throw new Error('Marcação de estudo inválida.');
    lesson[flag] = !!value;
    return lesson;
  }
}

export { Model, normalize };

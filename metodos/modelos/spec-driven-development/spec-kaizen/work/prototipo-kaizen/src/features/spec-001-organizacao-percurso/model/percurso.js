import { DEFAULT_AREA_PRIORITY } from '../areas/model/area-priority.js';
import * as validation from '../formularios/model/validation.js';
import * as content from './content-commands.js';
import * as lifecycle from '../arquivo/model/lifecycle.js';
import * as movement from '../movimentacao/model/movement.js';
import * as search from '../busca/model/search.js';
import * as study from '../aulas/model/study.js';
import * as resume from '../previas/model/resume.js';

const clone = (x) => JSON.parse(JSON.stringify(x));
class Model {
  constructor(seed) {
    this.state = clone(seed);
    for (const area of this.state.areas)
      area.priority ??= DEFAULT_AREA_PRIORITY;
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
    return (
      !!this.get(id) && this.chain(id).every((x) => !x.archived && !x.deletedAt)
    );
  }
  areaSection(id) {
    return lifecycle.areaSection(this, id);
  }
  areaList(section = 'active') {
    return lifecycle.areaList(this, section);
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
    const rows =
        this.get(id)?.kind === 'area'
          ? this.state.lessons.filter((lesson) => {
              const chain = this.chain(lesson.id);
              return (
                chain[0]?.id === id &&
                chain
                  .slice(1)
                  .every((item) => !item.archived && !item.deletedAt)
              );
            })
          : this.scope(id),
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
    return validation.validateName(this, name);
  }
  prepare(kind, fields) {
    return validation.prepare(this, kind, fields);
  }
  create(kind, parent, fields) {
    return content.create(this, kind, parent, fields);
  }
  edit(id, fields) {
    return content.edit(this, id, fields);
  }
  trashArea(id) {
    return lifecycle.trashArea(this, id);
  }
  restoreArea(id) {
    return lifecycle.restoreArea(this, id);
  }
  purgeArea(id) {
    return lifecycle.purgeArea(this, id);
  }
  place(id, targetId, position = 'before') {
    return movement.place(this, id, targetId, position);
  }
  destinations(id) {
    return movement.destinations(this, id);
  }
  move(id, parent) {
    return movement.move(this, id, parent);
  }
  reorder(id, offset) {
    return movement.reorder(this, id, offset);
  }
  archive(id) {
    return lifecycle.archive(this, id);
  }
  blocker(id) {
    return lifecycle.blocker(this, id);
  }
  restore(id) {
    return lifecycle.restore(this, id);
  }
  filter(rows, filters = {}) {
    return search.filter(this, rows, filters);
  }
  search(query) {
    return search.search(this, query);
  }
  studyOrder(scopeId) {
    return study.studyOrder(this, scopeId);
  }
  recordLessonVisit(id) {
    return study.recordLessonVisit(this, id);
  }
  areaResume(areaId) {
    return resume.areaResume(this, areaId);
  }
  nextPending(areaId) {
    return resume.nextPending(this, areaId);
  }
  studyLessons(areaId = '') {
    return study.studyLessons(this, areaId);
  }
  setCompletion(id, done) {
    return study.setCompletion(this, id, done);
  }
  setStudyFlag(id, flag, value) {
    return study.setStudyFlag(this, id, flag, value);
  }
}

export { Model };

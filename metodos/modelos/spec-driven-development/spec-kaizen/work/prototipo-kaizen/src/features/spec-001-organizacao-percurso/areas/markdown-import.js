const levels = {
  Base: 'Básico',
  Profissional: 'Intermediário',
  Especialização: 'Avançado',
  Básico: 'Básico',
  Intermediário: 'Intermediário',
  Avançado: 'Avançado',
};

export function parseRoadmap(text) {
  const result = { name: '', topics: [], lessons: [] };
  const stack = [];
  const numbered = new Map();
  let current = null;
  const fail = (line, message) => {
    throw new Error(`Linha ${line}: ${message}`);
  };
  for (const [index, raw] of text
    .replace(/^\uFEFF/, '')
    .split(/\r?\n/)
    .entries()) {
    const line = raw.trim();
    if (!line || /^[-*_]{3,}$/.test(line)) continue;
    const lesson = line.match(/^(?:[-*+]\s+)?\[([ xX])\]\s+(.+)$/);
    if (lesson) {
      if (current === null)
        fail(index + 1, 'adicione um tema antes das aulas.');
      result.lessons.push({
        name: lesson[2].trim(),
        parent: current,
        done: lesson[1].toLowerCase() === 'x',
      });
      continue;
    }
    const heading = line.match(/^(#{1,6})\s+(.+?)(?:\s+#+)?$/);
    const number = line.match(/^(\d+(?:\.\d+)*)\.?\s+(.+)$/);
    if (!heading && !number)
      fail(index + 1, 'use um título de tema ou uma aula em checklist.');
    if (heading?.[1] === '#') {
      if (result.name || result.topics.length)
        fail(index + 1, 'use apenas um título de área no início.');
      result.name = heading[2].trim();
      continue;
    }
    let title = heading ? heading[2] : number[2];
    let parent = null;
    if (heading) {
      const depth = heading[1].length - 2;
      if (depth > stack.length)
        fail(index + 1, 'não pule níveis de subtópicos.');
      stack.length = depth;
      parent = depth ? stack[depth - 1] : null;
    } else {
      const parts = number[1].split('.');
      if (parts.length > 1) {
        const key = parts.slice(0, -1).join('.');
        if (!numbered.has(key))
          fail(index + 1, 'o tema pai numerado não foi encontrado.');
        parent = numbered.get(key);
      }
      if (numbered.has(number[1]))
        fail(index + 1, 'numeração de tema repetida.');
      numbered.set(number[1], result.topics.length);
    }
    let level = '';
    const tag = title.match(/\s*\[([^\]]+)\]\s*$/);
    if (tag) {
      if (!levels[tag[1]])
        fail(
          index + 1,
          'nível desconhecido. Use Base, Profissional ou Especialização.',
        );
      level = levels[tag[1]];
      title = title.slice(0, tag.index).trim();
    }
    if (!title) fail(index + 1, 'informe o nome do tema.');
    current = result.topics.length;
    result.topics.push({ name: title, parent, level });
    if (heading) stack.push(current);
    if (result.topics.length > 200)
      fail(index + 1, 'limite de 200 temas por arquivo.');
  }
  if (!result.topics.length || !result.lessons.length)
    throw new Error(
      'O arquivo precisa conter temas e pelo menos uma aula em checklist.',
    );
  if (result.lessons.length > 1000)
    throw new Error('Importe até 1.000 aulas por arquivo.');
  return result;
}

export function importRoadmap(model, draft, name, includeCompleted = false) {
  const previous = JSON.stringify(model.state);
  try {
    const area = model.create('area', '', { name });
    const topics = draft.topics.map((topic) =>
      model.create('topic', area.id, { name: topic.name, level: topic.level }),
    );
    draft.topics.forEach((topic, index) => {
      topics[index].parent =
        topic.parent === null ? area.id : topics[topic.parent].id;
    });
    draft.lessons.forEach((lesson) => {
      const item = model.create('lesson', topics[lesson.parent].id, {
        name: lesson.name,
      });
      if (includeCompleted && lesson.done) model.setCompletion(item.id, true);
    });
    return area;
  } catch (error) {
    model.state = JSON.parse(previous);
    throw error;
  }
}

import { describe, it, expect } from 'vitest';
import { classifyVagaByTitleAndLabels } from './heuristic';

describe('classifyVagaByTitleAndLabels', () => {
  describe('Jovem Aprendiz', () => {
    it('matches "jovem aprendiz" in title', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Jovem Aprendiz - TI', labels: [] })).toBe('Jovem Aprendiz');
    });
    it('matches "jovemaprendiz" without space', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Vaga jovemaprendiz TI', labels: [] })).toBe('Jovem Aprendiz');
    });
  });

  describe('Estágio', () => {
    it('matches "estágio" in title', () => {
      expect(classifyVagaByTitleAndLabels({ title: '[Estágio] Frontend Dev', labels: [] })).toBe('Estágio');
    });
    it('matches "estagio" without accent', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Vaga estagio React', labels: [] })).toBe('Estágio');
    });
    it('matches "estagiário" in title', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Estagiário de desenvolvimento', labels: [] })).toBe('Estágio');
    });
    it('matches "intern" in english titles', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Frontend Intern', labels: [] })).toBe('Estágio');
    });
  });

  describe('Júnior', () => {
    it('matches "Júnior" with accent', () => {
      expect(classifyVagaByTitleAndLabels({ title: '[Júnior] React Dev', labels: [] })).toBe('Júnior');
    });
    it('matches "Junior" without accent', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Junior Developer', labels: [] })).toBe('Júnior');
    });
    it('matches "jr" abbreviation', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Dev jr. React', labels: [] })).toBe('Júnior');
    });
  });

  describe('Trainee', () => {
    it('matches "trainee" in title', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Programa Trainee Tech 2024', labels: [] })).toBe('Trainee');
    });
  });

  describe('Pleno', () => {
    it('matches "pleno" in title', () => {
      expect(classifyVagaByTitleAndLabels({ title: '[Pleno] Backend Engineer', labels: [] })).toBe('Pleno');
    });
    it('matches "mid-level"', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Mid-Level Frontend Developer', labels: [] })).toBe('Pleno');
    });
    it('matches "mid level" with space', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Dev mid level Node', labels: [] })).toBe('Pleno');
    });
  });

  describe('Sênior', () => {
    it('matches "Sênior" with accent', () => {
      expect(classifyVagaByTitleAndLabels({ title: '[Sênior] Fullstack Dev', labels: [] })).toBe('Sênior');
    });
    it('matches "Senior" without accent', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Senior Software Engineer', labels: [] })).toBe('Sênior');
    });
    it('matches "sr." abbreviation', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Dev sr. Golang', labels: [] })).toBe('Sênior');
    });
    it('matches "5+ anos"', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Backend dev 5+ anos', labels: [] })).toBe('Sênior');
    });
  });

  describe('Especialista', () => {
    it('matches "especialista"', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Especialista em Cloud', labels: [] })).toBe('Especialista');
    });
    it('matches "staff engineer"', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Staff Engineer Frontend', labels: [] })).toBe('Especialista');
    });
    it('matches "principal"', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Principal Engineer AWS', labels: [] })).toBe('Especialista');
    });
    it('matches "lead técnico"', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Lead Técnico Backend', labels: [] })).toBe('Especialista');
    });
  });

  describe('label fallback', () => {
    it('uses label when title has no match', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Desenvolvedor React', labels: ['Júnior', 'Remoto'] })).toBe('Júnior');
    });
    it('uses "Sênior" label when present', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Backend Dev', labels: ['Sênior', 'CLT'] })).toBe('Sênior');
    });
    it('pattern takes precedence over label', () => {
      expect(classifyVagaByTitleAndLabels({ title: '[Júnior] Dev', labels: ['Pleno'] })).toBe('Júnior');
    });
  });

  describe('A verificar fallback', () => {
    it('returns "A verificar" for ambiguous titles', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Desenvolvedor Full Stack', labels: ['Remoto', 'CLT'] })).toBe('A verificar');
    });
    it('returns "A verificar" for empty inputs', () => {
      expect(classifyVagaByTitleAndLabels({ title: '', labels: [] })).toBe('A verificar');
    });
    it('ignores non-nivel labels', () => {
      expect(classifyVagaByTitleAndLabels({ title: 'Dev React', labels: ['Remoto', 'PJ', 'React'] })).toBe('A verificar');
    });
  });
});

nterface FigureRecord {
  type: 'sphere' | 'cube' | 'pyramid';
  color: 'red' | 'blue' | 'green' | 'yellow' | 'white' | 'black';
}
interface IParser {
  parse(data: string): FigureRecord[];
}
interface IStatistic {
  calculate(records: FigureRecord[]): StatResult;
}
interface StatResult {
  name: string;
  data: Record<string, number>;
}
class JsonParser implements IParser {
  parse(data: string): FigureRecord[] {
    try {
      return JSON.parse(data);
    } catch {
      return [];
    }
  }
}
class ColorStatistic implements IStatistic {
  calculate(records: FigureRecord[]): StatResult {
    const result: Record<string, number> = {};
    for (const r of records) {
      result[r.color] = (result[r.color] || 0) + 1;
    }
    return { name: 'По цветам', data: result };
  }
}

class TypeStatistic implements IStatistic {
  calculate(records: FigureRecord[]): StatResult {
    const result: Record<string, number> = {};
    for (const r of records) {
      result[r.type] = (result[r.type] || 0) + 1;
    }
    return { name: 'По видам', data: result };
  }
}

class ConveyorAnalyzer {
  constructor(
    private parser: IParser,
    private statistics: IStatistic[]
  ) {}

  analyze(rawData: string): StatResult[] {
    const records = this.parser.parse(rawData);
    return this.statistics.map(s => s.calculate(records));
  }
}

const testLog = JSON.stringify([
  { type: 'sphere', color: 'red' },
  { type: 'cube', color: 'blue' },
  { type: 'sphere', color: 'red' },
  { type: 'pyramid', color: 'green' },
  { type: 'cube', color: 'red' },
  { type: 'sphere', color: 'blue' },
  { type: 'pyramid', color: 'yellow' },
  { type: 'cube', color: 'green' },
  { type: 'sphere', color: 'white' },
  { type: 'pyramid', color: 'red' },
]);

const analyzer = new ConveyorAnalyzer(
  new JsonParser(),
  [new ColorStatistic(), new TypeStatistic()]
);

const results = analyzer.analyze(testLog);

console.log('Результаты анализа логов конвейера:\n');
for (const stat of results) {
  console.log(`> ${stat.name}:`);
  for (const [key, value] of Object.entries(stat.data)) {
    console.log(`   ${key}: ${value}`);
  }
  console.log('');
}

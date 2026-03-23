const orderByProps = require('../index');

test('Сортировка сначала по списку, потом по алфавиту', () => {
    const obj = {name: 'мечник', health: 10, level: 2, attack: 80, defence: 40};
    const sortOrder = ['name', 'level'];

    const result = orderByProps(obj, sortOrder);

    const expectedResult = [
        {key: 'name', value: 'мечник'},
        {key: 'level', value: 2},
        {key: 'attack', value: 80},
        {key: 'defence', value: 40},
        {key: 'health', value: 10}
    ];

    expect(result).toEqual(expectedResult);
});

test('Сортировка по алфавиту, если порядок не задан', () => {
    const obj = { b: 2, a: 1, c: 3 };
    const result = orderByProps(obj, []);

    expect(result).toEqual([
        { key: "a", value: 1 },
        { key: "b", value: 2 },
        { key: "c", value: 3 }
    ]);
});

test('Должен соблюдать порядок, если все ключи указаны в массиве', () => {
    const obj = { z: 10, a: 5 };
    const result = orderByProps(obj, ["z", "a"]);

    expect(result).toEqual([
        { key: "z", value: 10 },
        { key: "a", value: 5 }
    ]);
});
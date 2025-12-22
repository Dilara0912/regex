import { getSortedProperties } from '../objProperties';

test('базовый случай сортировки', () => {
    const obj = {name: 'мечник', health: 10, level: 2, attack: 80, defence: 40};
    const sortOrder = ["name", "level"];
    const result = getSortedProperties(obj, sortOrder);
    
    expect(result).toEqual([
        {key: "name", value: "мечник"},
        {key: "level", value: 2},
        {key: "attack", value: 80},
        {key: "defence", value: 40},
        {key: "health", value: 10}
    ]);
});

test('Несуществующие ключи в sortOrder', () => {
    const obj = {name: 'мечник', health: 10, level: 2, attack: 80, defence: 40};
    const sortOrder = ["a", "b"];
    const result = getSortedProperties(obj, sortOrder);
    
    expect(result).toEqual([
        { key: 'attack', value: 80 },        
        { key: 'defence', value: 40 },
        { key: 'health', value: 10 },
        { key: 'level', value: 2 },
        { key: 'name', value: 'мечник' }
    ]);
});
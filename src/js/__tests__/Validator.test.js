import Validator from '../Validator';

test('корректное имя пользователя', () => {
    const obj = {name: 'Mechnik'};   
    const validator = new Validator(); 
    const result = validator.validateUsername(obj.name);    
    expect(result).toBe(true);
});

test('некорректное имя пользователя - эмодзи в имени', () => {
    const obj = {name: '😊Mechnik'}; 
    const validator = new Validator();   
    const result = validator.validateUsername(obj.name);    
    expect(result).toBe(false);
});

test('некорректное имя пользователя - имя начианется с подчеркивания', () => {
    const obj = {name: '_Mechnik'}; 
    const validator = new Validator();   
    const result = validator.validateUsername(obj.name);    
    expect(result).toBe(false);
});

test('некорректное имя пользователя - более 3 цифр в имени', () => {
    const obj = {name: 'Me4444nik'};  
    const validator = new Validator();  
    const result = validator.validateUsername(obj.name);    
    expect(result).toBe(false);
});

test('корректное имя пользователя - не более 3 цифр в имени', () => {
    const obj = {name: 'Me44nik'};    
    const validator = new Validator();
    const result = validator.validateUsername(obj.name);    
    expect(result).toBe(true);
});

test('некорректное имя пользователя - имя заканчивается на цифру', () => {
    const obj = {name: 'Mechnik1'};    
    const validator = new Validator();
    const result = validator.validateUsername(obj.name);    
    expect(result).toBe(false);
});

test('некорректное имя пользователя - имя начинается на цифру', () => {
    const obj = {name: '1Mechnik'};    
    const validator = new Validator();
    const result = validator.validateUsername(obj.name);    
    expect(result).toBe(false);
});

test('некорректное имя пользователя - имя начинается с тире', () => {
    const obj = {name: '-Mechnik'};    
    const validator = new Validator();
    const result = validator.validateUsername(obj.name);    
    expect(result).toBe(false);
});

test('некорректное имя пользователя - имя заканчивается на тире', () => {
    const obj = {name: 'Mechnik-'};    
    const validator = new Validator();
    const result = validator.validateUsername(obj.name);    
    expect(result).toBe(false);
});
const obj = {
    name: 'Rob', 
    health: 10, 
    level: 2, 
    attack: 80, 
    defence: 40
}

export default class Validator {
    validateUsername(name){
        const allowedLatinLetters = /^[\w-]+$/.test(name);//Допустимы только латинские буквы, подчёркивания _ и цифры (0-9), допустимо тире
        const maxThreeDigits = !/\d{4}/.test(name); //Имя не должно содержать подряд более трёх цифр
        const notStartWithDigits = !/^[0-9_-]/.test(name); // также начинаться и заканчиваться цифрами, символами подчёркивания или тире
        const notEndWithDigits = !/[0-9_-]$/.test(name); 
        const validStartEnd = notStartWithDigits && notEndWithDigits;

        return allowedLatinLetters && maxThreeDigits && validStartEnd;
    }
}

const validator = new Validator();
console.log(validator.validateUsername(obj.name));


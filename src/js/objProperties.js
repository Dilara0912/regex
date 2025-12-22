const obj = {
    name: 'мечник', 
    health: 10, 
    level: 2, 
    attack: 80, 
    defence: 40
}

const sortOrder = ["name", "level"]; //порядок сортировки свойст - дано

export function getSortedProperties(obj, sortOrder){   
    const result = [];
    for(let i = 0; i < sortOrder.length; i++){//Добавляем свойства из sortOrder в указанном порядке
        const key = sortOrder[i];
        if(key in obj){
            result.push({key, value: obj[key]});
        }
    }
    //Создаем Set уже обработанных ключей для быстрой проверки
    const processedKeys = new Set(result.map(item => item.key));

    const otherKeys = [];
    for(const key in obj) {//Собираем остальные свойства
        if(!processedKeys.has(key)){// Пропускаем уже обработанные свойства
            otherKeys.push({key, value: obj[key]});
        }  
    }     

    otherKeys.sort((a, b) => a.key.localeCompare(b.key));//Сортируем оставшиеся свойства по алфавиту
    
    for (let i = 0; i < otherKeys.length; i++) {
        result.push(otherKeys[i]);
    }
    
    return result;
}

console.log(getSortedProperties(obj, ["a", "b"]));
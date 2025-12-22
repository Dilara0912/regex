const character = {
  name: 'Лучник',
  type: 'Bowman',
  health: 50,
  level: 3,
  attack: 40,
  defence: 10,
  special: [
    {
      id: 8,
      name: 'Двойной выстрел',
      icon: 'http://...',
      description: 'Двойной выстрел наносит двойной урон'
    }, 
    {
      id: 9,
      name: 'Нокаутирующий удар',
      icon: 'http://...'
      // <- обратите внимание, описание "засекречено"
    }
  ]	
}

export function extractAttacks(character){
    const {special} = character;// Деструктуризация аргумента
    return special.map((item) => {// Извлекаем нужные поля с default значением для description
        const {
            id, 
            name, 
            icon, 
            description = 'Описание недоступно'
        } = item;

        return {id, name, icon, description};
    });
}

console.log(extractAttacks(character));
const mode = process.env.NODE_ENV || 'development';
if (mode === 'production') {
    require('dotenv').config({ path: '.env.production' });
} else if (mode === 'domain') {
    require('dotenv').config({ path: '.env.domain' });
} else {
    require('dotenv').config({ path: '.env.development' });
}

console.log('=== Информация о режиме работы ===');
console.log('Текущий режим:', mode);
console.log('MODE из .env:', process.env.MODE);
console.log('Имя:', process.env.FIRST_NAME);
console.log('Фамилия:', process.env.LAST_NAME);
console.log('==================================');
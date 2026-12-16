import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import 'dotenv/config';
import { AllergyType, PrismaClient } from '../generated/prisma/client.js';
// import { faker } from '@faker-js/faker';
import { Faker, hu } from '@faker-js/faker';

const faker = new Faker({locale: hu})

const adapter = new PrismaMariaDb({
    host: process.env.DATABASE_HOST,
    user: process.env.DATABASE_USER,
    password: process.env.DATABASE_PASSWORD,
    port: Number(process.env.DATABASE_PORT),
    database: process.env.DATABASE_DB,
});
const db = new PrismaClient({ adapter });
 
async function main() {
    try {
        console.log('Seeding...');

        await db.category.createMany({
            data: [
                {name:'Tejtermékek'},
                {name:'Zöldség'},
                {name:'Gyümölcs'},
                {name:'Elektronikai'},
                {name:'Hús'}
            ]
        })
        for (let i = 0; i < 500; i++) {
            await db.product.create({
                data: {
                    name: faker.commerce.product(),
                    price: faker.number.int({min:2000, max: 30000, multipleOf:500}),
                    saleStart: faker.date.soon(),
                    allergy: faker.helpers.enumValue(AllergyType),
                    categoryId: faker.number.int({min:1, max:5})
                }
            })
        }
    } finally {
        db.$disconnect();
    }
}
main()
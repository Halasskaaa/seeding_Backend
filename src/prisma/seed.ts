import { PrismaMariaDb } from '@prisma/adapter-mariadb';
import 'dotenv/config';
import { PrismaClient } from '../generated/prisma/client.js';
 
 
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
        for (let i = 0; i < 50; i++) {
            await db.product.create({
                data: {
                    name: 'Product #' + i,
                    price: Math.floor(Math.random() * 10000 + 1000),
                    saleStart: new Date(),
                    allergy: 'None',
                    categoryId: 1
                }
            })
        }
    } finally {
        db.$disconnect();
    }
}
main()
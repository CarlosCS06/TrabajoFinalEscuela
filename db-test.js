import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    try {
        console.log('Intentando conectar a la base de datos...')
        await prisma.$connect()
        console.log('✅ Conexión exitosa!')
        const userCount = await prisma.user.count()
        console.log(`Número de usuarios en la base de datos: ${userCount}`)
    } catch (error) {
        console.error('❌ Error de conexión:')
        console.error(error)
    } finally {
        await prisma.$disconnect()
    }
}

main()

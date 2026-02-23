import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
    const adminEmail = 'admin@escuela.com'
    const adminName = 'Admin Principal'
    const adminPassword = 'adminpassword123'

    console.log('Limpiando base de datos (Estudiantes, Asignaturas, Grupos)...')
    await prisma.estudiante.deleteMany()
    await prisma.asignatura.deleteMany()
    await prisma.grupo.deleteMany()

    // Comprobamos si el admin ya existe
    const existingAdmin = await prisma.user.findUnique({
        where: { email: adminEmail }
    })

    if (!existingAdmin) {
        console.log('Creando usuario administrador...')
        const hashedPassword = await bcrypt.hash(adminPassword, 10)
        await prisma.user.create({
            data: {
                name: adminName,
                email: adminEmail,
                password: hashedPassword,
                role: 'ADMIN'
            }
        })
        console.log('Usuario administrador creado.')
    } else {
        console.log('El usuario administrador ya existe.')
    }

    // --- GRUPOS ---
    console.log('Creando grupos de prueba...')
    const g1 = await prisma.grupo.create({
        data: { nombre: '1º ESO A', tutor: 'Sofía García', aula: 'Próxima a conserjería' }
    })
    const g2 = await prisma.grupo.create({
        data: { nombre: '2º ESO B', tutor: 'Marcos López', aula: 'Primera planta' }
    })

    // --- ASIGNATURAS ---
    console.log('Creando asignaturas de prueba...')
    await prisma.asignatura.create({
        data: { nombre: 'Matemáticas', profesor: 'Alberto Einstein', horas_semana: 4 }
    })
    await prisma.asignatura.create({
        data: { nombre: 'Lengua', profesor: 'Cervantes', horas_semana: 4 }
    })
    await prisma.asignatura.create({
        data: { nombre: 'Historia', profesor: 'Heródoto', horas_semana: 3 }
    })

    // --- ESTUDIANTES ---
    console.log('Creando estudiantes de prueba...')
    await prisma.estudiante.create({
        data: {
            nombre: 'Juanito Pérez',
            fecha_nacimiento: new Date('2010-05-15'),
            tutor_legal: 'Ana Pérez',
            grupoId: g1.id
        }
    })
    await prisma.estudiante.create({
        data: {
            nombre: 'María López',
            fecha_nacimiento: new Date('2011-09-20'),
            tutor_legal: 'Paco López',
            grupoId: g2.id
        }
    })

    console.log('✅ Base de datos poblada con éxito.')
}

main()
    .catch((e) => {
        console.error('❌ Error durante el seeding:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })

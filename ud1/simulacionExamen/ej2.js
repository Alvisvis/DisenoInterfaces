const empleados = [
    { nombre: "Ana", edad: 23, salario: 1800 },
    { nombre: "Luis", edad: 35, salario: 2500 },
    { nombre: "Marta", edad: 28, salario: 2100 },
    { nombre: "Pedro", edad: 19, salario: 1500 },
    { nombre: "Lucía", edad: 42, salario: 3000 }
];

const analizarEmpleados = (empleados) => {
    if (empleados.length === 0) {
        return "No hay empleados";
    }
    const salarios = [empleados.salario];
    return {
        totalEmpleados: empleados.length,
        salarioMaximo: Math.max(...salarios),
        salarioMinimo: Math.min(...salarios),
        salarioMedio: empleados.reduce((media, suma) => media + suma.salario, 0) / empleados.length,
        empleadosSalario2000: empleados.filter((salario) => salario.salario >= 2000).length,
        hayMenor25: empleados.filter((menor) => menor.edad < 25)
    };

};
console.log(analizarEmpleados(empleados));
console.log(analizarEmpleados([]));
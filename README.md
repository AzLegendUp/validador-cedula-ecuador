# Validador de Cédula Ecuatoriana

Este proyecto es una aplicación web desarrollada con **HTML, CSS y JavaScript** que permite validar matemáticamente una cédula ecuatoriana mediante el algoritmo de **módulo 10**.

El sistema verifica que la cédula ingresada tenga el formato correcto, valide el código de provincia, compruebe el tercer dígito y calcule el dígito verificador para determinar si la cédula es válida o inválida.

## Características del proyecto

* Validación de cédula ecuatoriana de 10 dígitos.

* Verificación del código de provincia.

* Validación del tercer dígito para persona natural.

* Aplicación del algoritmo módulo 10.

* Visualización del resultado de la validación.

* Muestra del detalle básico de la cédula:

  * Cédula ingresada.
  * Provincia.
  * Tercer dígito.
  * Último dígito.

* Historial de validaciones.

* Reporte de cédulas válidas e inválidas.

* Almacenamiento local usando `localStorage`.

* Interfaz responsive adaptable a computadoras y dispositivos móviles.

## Tecnologías utilizadas

* HTML5
* CSS3
* JavaScript
* LocalStorage

## Estructura del proyecto

```txt
validador-cedula-ecuador/
│
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Funcionamiento del sistema

El usuario ingresa una cédula ecuatoriana en el formulario. Luego, el sistema realiza las siguientes validaciones:

1. Comprueba que la cédula tenga exactamente 10 dígitos.
2. Verifica que el código de provincia sea válido.
3. Comprueba que el tercer dígito sea menor a 6, ya que corresponde a una persona natural.
4. Valida que la cédula no tenga todos los dígitos iguales.
5. Aplica el algoritmo de módulo 10.
6. Compara el dígito verificador calculado con el último dígito de la cédula.
7. Muestra si la cédula es válida o inválida.

## Algoritmo utilizado

El sistema utiliza el algoritmo de **módulo 10**, que consiste en multiplicar los primeros 9 dígitos de la cédula por una serie de coeficientes:

```txt
2, 1, 2, 1, 2, 1, 2, 1, 2
```

Luego se suman los resultados y se calcula el dígito verificador. Si el dígito calculado coincide con el último dígito de la cédula, entonces la cédula es válida matemáticamente.

## Ejemplo de uso

Cédula ingresada:

```txt
1729346914
```

Resultado:

```txt
La cédula es válida.
```

Detalle mostrado:

```txt
Cédula ingresada: 1729346914
Provincia: 17 - Pichincha
Tercer dígito: 2
Último dígito de la cédula: 4
```

## Captura de pantalla

Puedes agregar aquí una imagen del proyecto funcionando:

<p align="center">
  <img width="700" alt="Captura del sistema" src="https://github.com/user-attachments/assets/320278c1-152d-401f-b35e-d9846a174a96" />
</p>

## Cómo ejecutar el proyecto

1. Descarga o clona este repositorio.

```bash
git clone https://github.com/AzLegendUp/validador-cedula-ecuador.git
```

2. Ingresa a la carpeta del proyecto.

```bash
cd validador-cedula-ecuador
```

3. Abre el archivo `index.html` en tu navegador.

No es necesario instalar dependencias, ya que el proyecto funciona directamente en el navegador.

## Autor

**David Freddy Coello Cherrez**

## Nota importante

Este sistema valida una cédula ecuatoriana de forma matemática mediante el algoritmo correspondiente. Sin embargo, esta validación no garantiza que la cédula exista oficialmente o que pertenezca a una persona real.

Para comprobar la existencia oficial de una cédula, sería necesario consultar una fuente autorizada del Estado ecuatoriano.

## Estado del proyecto

Proyecto académico finalizado para demostrar el uso de HTML, CSS y JavaScript en la validación de datos.

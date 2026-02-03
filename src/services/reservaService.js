const e = require('express');
const Reserva = require('../models/Reserva');

function validarHoras(hora_inicio, hora_fin) {
   console.log(hora_inicio, hora_fin);
  const h_inicio = Number.parseInt(String(hora_inicio).substring(0, 2));
  const m_inicio = Number.parseInt(String(hora_inicio).substring(3, 5));
  const h_fin = Number.parseInt(String(hora_fin).substring(0, 2));
  const m_fin = Number.parseInt(String(hora_fin).substring(3, 5));
  const inicio_ms = h_inicio * 3600000 + m_inicio * 60000;
  const fin_ms = h_fin * 3600000 + m_fin * 60000;

  const rangoValido = inicio_ms < fin_ms;

  const limite_inicio = 7 * 3600000; // 7:00 AM en ms
  const limite_fin = 21 * 3600000; // 9:00 PM en ms
  console.log(inicio_ms, fin_ms, limite_inicio, limite_fin);

  const enHorario = (inicio_ms >= limite_inicio) && (fin_ms <= limite_fin);

  return rangoValido && enHorario;
}


function validarFecha(fecha_reserva){
    const d = Number.parseInt(fecha_reserva.substring(0,2));
    const m = Number.parseInt(fecha_reserva.substring(3,5));
    const a = Number.parseInt(fecha_reserva.substring(6,));
    const hoy = Date.now();
    const fecha_r = new Date(a, m-1, d).getTime();
    const fechaValida = fecha_r >= (hoy+7*24*60*60*1000); // 7 días en milisegundos
    return fechaValida
}

function validarDia(fecha_reserva){
    const d = Number.parseInt(fecha_reserva.substring(0,2));
    const m = Number.parseInt(fecha_reserva.substring(3,5));
    const a = Number.parseInt(fecha_reserva.substring(6,));
    const fecha = new Date(a, m-1, d);
    const dia = fecha.getDay();
    return (dia !=0); //No permite reservas los domingos
}

function validarSala(sala){
    const salaRegex = /^[A-Z][1-9]$/;
    return salaRegex.test(sala);
}

function verificarHorariosSeparados(h_inicio1, h_fin1, h_inicio2, h_fin2)
{
    const hi_1 = Number.parseInt(String(h_inicio1).substring(0, 2)) * 60 + Number.parseInt(String(h_inicio1).substring(3, 5));
    const hf_1 = Number.parseInt(String(h_fin1).substring(0, 2)) * 60 + Number.parseInt(String(h_fin1).substring(3, 5));
    const hi_2 = Number.parseInt(String(h_inicio2).substring(0, 2)) * 60 + Number.parseInt(String(h_inicio2).substring(3, 5));
    const hf_2 = Number.parseInt(String(h_fin2).substring(0, 2)) * 60 + Number.parseInt(String(h_fin2).substring(3, 5));

    if((hi_1 >= hi_2) && (hi_1 <= hf_2))
    {
        return false;
    }
    else if((hf_1 >= hi_2) && (hf_1 <= hf_2))
    {
        return false;
    }else{
        return true;
    }
}


async function validarReservaDuplicada(datos_reserva)
{
    const{fecha, hora_inicio, hora_fin, sala} = datos_reserva;

    const reservasSimilares = await Reserva.find({fecha: fecha, sala: sala});
    console.log(reservasSimilares);
    if(reservasSimilares.length == 0)
    {
        return true;
    }
    else{
        for(let reserva of reservasSimilares)
        {
            if(!verificarHorariosSeparados(hora_inicio, hora_fin, reserva.hora_inicio, reserva.hora_fin))
            {
                return false;
            }
        }
        return true;
    }
}

function validarReservaCompleta(datos_reserva)
{
    const {fecha, hora_inicio, hora_fin, sala} = datos_reserva;
    if(!fecha || !hora_inicio || !hora_fin || !sala)
    {
        throw new Error('Faltan datos para la reserva.', {status: 400});
    }
}

async function validarReserva(datos_reserva)
{
    const {fecha, hora_inicio, hora_fin, sala} = datos_reserva;
    console.log(fecha, hora_inicio, hora_fin, sala);
    if(!validarFecha(fecha))
    {
        throw new Error('La fecha de la reserva debe ser al menos 3 días después de la fecha actual.', {status: 400});
    }
    if(!validarDia(fecha))
    {
        throw new Error('No se permiten reservas los domingos.', {status: 400});
    }
    if(!validarHoras(hora_inicio, hora_fin))
    {
        throw new Error('El rango horario está fuera del horario permitido (7am-9pm).', {status: 400});
    }
    if(!validarSala(sala))
    {
        throw new Error('La sala indicada no es válida. Formato correcto: Letra mayúscula seguida de número (ejemplo: A1).', {status: 400});
    }
    console.log('Antes de validar reserva duplicada');
    console.log(validarReservaDuplicada(datos_reserva));
    if(!await validarReservaDuplicada(datos_reserva))
    {
        throw new Error('Ya existe una reserva en el mismo horario para la sala indicada.', {status: 400});
    }
    return true;
}

async function validarNuevaReserva(datos_reserva) {
    validarReservaCompleta(datos_reserva);
    await validarReserva(datos_reserva);
}

module.exports = {
    validarReserva,
    validarNuevaReserva
};
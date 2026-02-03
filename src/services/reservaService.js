const Reserva = require('../models/Reserva');

function validarHoras(hora_inicio, hora_fin) {
// Pasa las horas a números
  const h_inicio = Number.parseInt(hora_inicio.replace(':', ''));
  const h_fin = Number.parseInt(hora_fin.replace(':', ''));
  //Valida que la hora de fin sea menor que la hora de inicio
  const rangoValido = h_inicio < h_fin;
  //Valida que no empiece muy temprano (antes de las 7am) o
  //que termine muy tarde (luego de las 9pm)
  const enHorario = (h_inicio > 700) && (h_fin < 2100)
  return rangoValido && enHorario;
}

function validarFecha(fecha_reserva){
    const d = Number.parseInt(fecha_reserva.substring(0,2));
    const m = Number.parseInt(fecha_reserva.substring(3,5));
    const a = Number.parseInt(fecha_reserva.substring(6,));
    const hoy = Date.now();
    const fecha_r = new Date(a, m-1, d).getDate();
    const fechaValida = fecha_r >= (hoy+3*24*60*60*1000); // 3 días en milisegundos
    return fechaValida
}

function validarDia(fecha_reserva){
    const d = Number.parseInt(fecha_reserva.substring(0,2));
    const m = Number.parseInt(fecha_reserva.substring(3,5));
    const a = Number.parseInt(fecha_reserva.substring(6,));
    const fecha = new Date(a, m-1, d);
    const dia = fecha.getDay();
    if(dia==0){
        return false;
    }
    return true;
}

function validarSala(sala){
    const salaRegex = /^[A-Z]{1}[0-9]{1}$/;
    return salaRegex.test(sala);
}

function verificarHorariosSeparados(h_inicio1, h_fin1, h_inicio2, h_fin2)
{
    const hi_1 = Number.parseInt(h_inicio1.replace(':', ''));
    const hf_1 = Number.parseInt(h_fin1.replace(':', ''));
    const hi_2 = Number.parseInt(h_inicio2.replace(':', ''));
    const hf_2 = Number.parseInt(h_fin2.replace(':', ''));
    //Compara que la hora de inicio no se encuentre dentro del rango horario 2 
    if(hi_1 >= hi_2 && hi_1 <= hf_2)
    {
        return false;
    }
    //Compara que la hora de finalización no se encuentre dentro del rango horario 2
    if(hf_1 >= hi_2 && hf_1 <= hf_2)
    {
        return false;
    }
    return true;
}


function validarReservaDuplicada(datos_reserva)
{
    const{fecha, hora_inicio, hora_fin, sala} = datos_reserva;
    const reservasSimilares = Reserva.find({fecha: fecha, sala: sala,}).get();
    if(reservasSimilares.length==0)
    {
        return true;
    }
    else{
        for(let i=0; i<reservasSimilares.length;i++)
        {
            const reserva = reservasSimilares[i];
            if(!verificarHorariosSeparados(hora_inicio, hora_fin, reserva.hora_inicio, reserva.hora_fin))
            {
                return false;
            }
        }
        return true;
    }
}
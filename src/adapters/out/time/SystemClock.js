import { ClockPort } from '../../../application/ports/out/ClockPort.js';

/** ADAPTADOR DE SALIDA — implementa `ClockPort` con el reloj del sistema. */
export class SystemClock extends ClockPort {
  now() {
    return new Date();
  }
}

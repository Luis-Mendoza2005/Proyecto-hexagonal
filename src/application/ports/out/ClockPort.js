/**
 * PUERTO DE SALIDA — la hora actual. La regla «un alquiler finalizó cuando su fecha de fin
 * pasó» depende del tiempo; al recibirlo como puerto, el núcleo no depende del reloj del sistema.
 */
export class ClockPort {
  /** @returns {Date} */
  now() {
    throw new Error('ClockPort.now no implementado');
  }
}

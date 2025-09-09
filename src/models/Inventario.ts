export class Inventario {
  private static instancia: Inventario;
  private equipos: { nombre: string, tipo: string, estado: string }[] = []

  public static obtenerInstancia(): Inventario {
    if (!Inventario.instancia) {
      Inventario.instancia = new Inventario();
    }

    return Inventario.instancia;
  }

  public agregarEquipo(nombre: string, tipo: string, estado: string) {
    this.equipos.push({ nombre, tipo, estado })
  }

  public listarEquipo() {
    return [...this.equipos]
  }
}

const inventario = Inventario.obtenerInstancia();
inventario.agregarEquipo("Notebook", "Portatil", "disponible");
console.log(inventario.listarEquipo());

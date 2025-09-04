enum EstadoEquipo {
  DISPONIBLE = "disponible",
  EN_REPARACION = "en reparación",
}

type Equipo = {
  nombre: string;
  tipo: string;
  estado: EstadoEquipo;
};

export class Inventario {
  private static instancia: Inventario;
  private equipos: Equipo[] = [];

  public static obtenerInstancia(): Inventario {
    if (!Inventario.instancia) {
      Inventario.instancia = new Inventario();
    }

    return Inventario.instancia;
  }

  agregarEquipo(equipo: string): string {
    this.equipos.push(equipo);
  }
}

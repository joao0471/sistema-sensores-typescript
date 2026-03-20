import type { Sensor } from "../types/sensor.js";
import type { StatusMedicao } from "../types/statusMedicao.js";
export interface Medicao {
    id: number;
    sensor: Sensor;
    valor: number;
    data: Date;
    status: StatusMedicao;
}
//# sourceMappingURL=medicao.d.ts.map
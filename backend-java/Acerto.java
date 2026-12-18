import java.util.ArrayList;
import java.util.List;

public class Acerto {

    // valor sempre em centavos; participantes[i] = true se a pessoa i entra na divisão
    public record Gasto(int pagador, long valor, boolean[] participantes) {}

    public record Transferencia(int de, int para, long valor) {}

    // Saldo positivo = tem a receber, negativo = deve
    public static long[] calcularSaldos(int nPessoas, List<Gasto> gastos) {
        long[] saldos = new long[nPessoas];

        for (Gasto gasto : gastos) {
            int qtd = 0;
            for (int i = 0; i < nPessoas; i++) {
                if (gasto.participantes()[i]) qtd++;
            }
            if (qtd == 0) continue;

            long base = gasto.valor() / qtd;
            long resto = gasto.valor() % qtd; // centavos que sobram

            saldos[gasto.pagador()] += gasto.valor();

            for (int i = 0; i < nPessoas; i++) {
                if (!gasto.participantes()[i]) continue;
                long parte = base;
                if (resto > 0) { // distribui os centavos que sobraram, 1 a 1
                    parte++;
                    resto--;
                }
                saldos[i] -= parte;
            }
        }
        return saldos;
    }

    // Trabalha numa cópia, então o array original de saldos não é alterado
    public static List<Transferencia> calcularTransferencias(long[] saldosOriginais) {
        long[] saldos = saldosOriginais.clone();
        List<Transferencia> resultado = new ArrayList<>();

        while (true) {
            int credor = 0, devedor = 0;
            for (int i = 1; i < saldos.length; i++) {
                if (saldos[i] > saldos[credor]) credor = i;
                if (saldos[i] < saldos[devedor]) devedor = i;
            }

            if (saldos[credor] == 0 || saldos[devedor] == 0) break;

            long valor = Math.min(saldos[credor], -saldos[devedor]);
            resultado.add(new Transferencia(devedor, credor, valor));

            saldos[credor] -= valor;
            saldos[devedor] += valor;
        }
        return resultado;
    }
}
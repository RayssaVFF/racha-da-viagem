import java.util.List;

public class Main {

    static String reais(long centavos) {
        String sinal = centavos < 0 ? "-" : "";
        centavos = Math.abs(centavos);
        return String.format("%sR$ %d,%02d", sinal, centavos / 100, centavos % 100);
    }

    public static void main(String[] args) {
        String[] nomes = {"Ana", "Bia", "Caio", "Duda"};
        int nPessoas = nomes.length;

        List<Acerto.Gasto> gastos = List.of(
            new Acerto.Gasto(0, 80000, new boolean[]{true, true, true, true}),   // Hospedagem (Ana)
            new Acerto.Gasto(1, 8000,  new boolean[]{true, true, true, true}),   // Pizza (Bia)
            new Acerto.Gasto(2, 3500,  new boolean[]{false, false, true, true}), // Uber (Caio, so Caio e Duda)
            new Acerto.Gasto(3, 20000, new boolean[]{true, true, true, true})    // Passeio (Duda)
        );

        long[] saldos = Acerto.calcularSaldos(nPessoas, gastos);

        System.out.println("Saldos:");
        for (int i = 0; i < nPessoas; i++) {
            System.out.println("  " + nomes[i] + ": " + reais(saldos[i]));
        }

        System.out.println("\nTransferencias:");
        for (Acerto.Transferencia t : Acerto.calcularTransferencias(saldos)) {
            System.out.println("  " + nomes[t.de()] + " paga " + reais(t.valor()) + " para " + nomes[t.para()]);
        }
    }
}
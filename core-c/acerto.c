#include "acerto.h"

void calcular_saldos(int n_pessoas, const Gasto *gastos, int n_gastos, long *saldos) {
    for (int i = 0; i < n_pessoas; i++) {
        saldos[i] = 0;
    }

    for (int g = 0; g < n_gastos; g++) {
        int qtd = 0;
        for (int i = 0; i < n_pessoas; i++) {
            if (gastos[g].participantes[i]) qtd++;
        }
        if (qtd == 0) continue;

        long base = gastos[g].valor / qtd;
        long resto = gastos[g].valor % qtd;  // centavos que sobram

        saldos[gastos[g].pagador] += gastos[g].valor;

        for (int i = 0; i < n_pessoas; i++) {
            if (!gastos[g].participantes[i]) continue;
            long parte = base;
            if (resto > 0) {  // distribui os centavos que sobraram, 1 a 1
                parte++;
                resto--;
            }
            saldos[i] -= parte;
        }
    }
}

int calcular_transferencias(int n_pessoas, long *saldos, Transferencia *saida) {
    int total = 0;

    while (total < MAX_TRANSFERENCIAS) {
        int credor = 0, devedor = 0;
        for (int i = 1; i < n_pessoas; i++) {
            if (saldos[i] > saldos[credor]) credor = i;
            if (saldos[i] < saldos[devedor]) devedor = i;
        }

        if (saldos[credor] == 0 || saldos[devedor] == 0) break;

        long valor = saldos[credor];
        if (-saldos[devedor] < valor) valor = -saldos[devedor];

        saida[total].de = devedor;
        saida[total].para = credor;
        saida[total].valor = valor;
        total++;

        saldos[credor] -= valor;
        saldos[devedor] += valor;
    }

    return total;
}
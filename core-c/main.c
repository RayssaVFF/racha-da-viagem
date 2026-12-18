#include <stdio.h>
#include "acerto.h"

static void imprimir_reais(long centavos) {
    if (centavos < 0) {
        printf("-");
        centavos = -centavos;
    }
    printf("R$ %ld,%02ld", centavos / 100, centavos % 100);
}

int main(void) {
    const char *nomes[] = {"Ana", "Bia", "Caio", "Duda"};
    int n_pessoas = 4;

    Gasto gastos[] = {
        {.pagador = 0, .valor = 80000, .participantes = {1, 1, 1, 1}},  // Hospedagem (Ana)
        {.pagador = 1, .valor = 8000,  .participantes = {1, 1, 1, 1}},  // Pizza (Bia)
        {.pagador = 2, .valor = 3500,  .participantes = {0, 0, 1, 1}},  // Uber (Caio, so Caio e Duda)
        {.pagador = 3, .valor = 20000, .participantes = {1, 1, 1, 1}},  // Passeio (Duda)
    };
    int n_gastos = sizeof(gastos) / sizeof(gastos[0]);

    long saldos[MAX_PESSOAS];
    Transferencia transferencias[MAX_TRANSFERENCIAS];

    calcular_saldos(n_pessoas, gastos, n_gastos, saldos);

    printf("Saldos:\n");
    for (int i = 0; i < n_pessoas; i++) {
        printf("  %s: ", nomes[i]);
        imprimir_reais(saldos[i]);
        printf("\n");
    }

    int n = calcular_transferencias(n_pessoas, saldos, transferencias);

    printf("\nTransferencias:\n");
    for (int i = 0; i < n; i++) {
        printf("  %s paga ", nomes[transferencias[i].de]);
        imprimir_reais(transferencias[i].valor);
        printf(" para %s\n", nomes[transferencias[i].para]);
    }

    return 0;
}
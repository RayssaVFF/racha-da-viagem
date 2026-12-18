#ifndef ACERTO_H
#define ACERTO_H

#define MAX_PESSOAS 20
#define MAX_TRANSFERENCIAS 20

typedef struct {
    int pagador;                     // índice de quem pagou
    long valor;                      // valor em centavos
    int participantes[MAX_PESSOAS];  // 1 = participa da divisão, 0 = não
} Gasto;

typedef struct {
    int de;      // índice de quem paga
    int para;    // índice de quem recebe
    long valor;  // em centavos
} Transferencia;

// Calcula o saldo de cada pessoa (positivo = tem a receber, negativo = deve)
void calcular_saldos(int n_pessoas, const Gasto *gastos, int n_gastos, long *saldos);

// Gera as transferências que zeram os saldos. Retorna quantas foram geradas.
int calcular_transferencias(int n_pessoas, long *saldos, Transferencia *saida);

#endif
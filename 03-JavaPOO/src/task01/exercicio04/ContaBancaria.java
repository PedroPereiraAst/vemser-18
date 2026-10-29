package task01.exercicio04;

public class ContaBancaria {
    private String titular;
    private int numeroConta;
    private double saldo;

    public ContaBancaria(String titular, int numeroConta, double saldo) {
        this.titular = titular;
        this.numeroConta = numeroConta;
        this.saldo = saldo;
    }

    public String getTitular() {
        return titular;
    }
    public int getNumeroConta() {
        return numeroConta;
    }
    public double getSaldo() {
        return saldo;
    }

    protected void valorSaque(double valor) {
        this.saldo -= valor;
    }

    public double depositar(double valor) {
        if (valor > 0) {
            this.saldo += valor;
            System.out.println("Depósito de R$ " + valor + " realizado. Saldo atual: R$ " + this.saldo);
        } else {
            System.out.println("Valor de depósito inválido: R$ " + valor);
        }
        return this.saldo;
    }

    public double sacar(double valor) {
        if (valor <= 0) {
            System.out.println("O valor de saque deve ser positivo.");
            return this.saldo;
        }

        if (this.saldo >= valor) {
            valorSaque(valor);
            System.out.println("Saque de R$ " + valor + " realizado. Saldo restante: R$ " + this.saldo);
        } else {
            System.out.println("Saldo insuficiente para saque de R$ " + valor);
        }
        return this.saldo;
    }
}

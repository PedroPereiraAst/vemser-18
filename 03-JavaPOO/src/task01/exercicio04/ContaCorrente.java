package task01.exercicio04;

public class ContaCorrente extends ContaBancaria {
    private double limite;

    public ContaCorrente(String titular, int numeroConta, double saldo, double limite) {
        super(titular, numeroConta, saldo);
        this.limite = limite;
    }

    public double getLimite() {
        return limite;
    }


    @Override
    public double sacar(double valor) {
        if (valor <= 0) {
            System.out.println("O valor de saque deve ser positivo.");
            return getSaldo();
        }


        if (getSaldo() + limite >= valor) {
            valorSaque(valor);
            System.out.println("Saque de R$ " + valor + " realizado com sucesso. Saldo atual: R$ " + getSaldo());
        } else {
            System.out.println("Limite de insuficiente! Saldo + Limite disponível: R$ " + (getSaldo() + limite));
        }
        return getSaldo();
    }
}

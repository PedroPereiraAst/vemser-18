package task01.exercicio04;

public class ContaPoupanca extends ContaBancaria {

    public ContaPoupanca(String titular, int numeroConta, double saldo) {
        super(titular, numeroConta, saldo);
    }

    @Override
    public double sacar(double valor) {
        return super.sacar(valor);
    }

    public void renderRendimento(double taxa) {
        if (taxa > 0) {
            double rendimento = getSaldo() * taxa;
            depositar(rendimento);
            System.out.println("Rendimento de " + (taxa * 100) + "% aplicado (+R$ " + rendimento + ").");
        } else {
            System.out.println("Taxa de rendimento inválida: " + taxa);
        }
    }
}

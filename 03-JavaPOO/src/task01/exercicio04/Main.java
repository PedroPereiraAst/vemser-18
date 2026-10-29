package task01.exercicio04;

public class Main {
    public static void main(String[] args) {
        System.out.println("=== CONTA CORRENTE ===");
        ContaCorrente cc = new ContaCorrente("Plinio", 1001, 500.0, 300.0);
        System.out.println("Titular: " + cc.getTitular());
        System.out.println("Conta: " + cc.getNumeroConta());
        System.out.println("Saldo inicial: R$ " + cc.getSaldo() + " | Limite Cheque Especial: R$ " + cc.getLimite());

        System.out.println("--- 1. Saque comum de R$ 200,00 ---");
        cc.sacar(200.0);

        System.out.println("--- 2. Saque a descoberto de R$ 450,00 ---");
        cc.sacar(450.0);

        System.out.println("--- 3. Estourando o limite de R$ 200,00 ---");
        cc.sacar(200.0);

        System.out.println("--- 4. Depósito de recuperação de R$ 500,00 ---");
        cc.depositar(500.0);

        System.out.println("\n=== CONTA POUPANCA ===");
        ContaPoupanca cp = new ContaPoupanca("Paulo", 2001, 1000.0);
        System.out.println("Titular: " + cp.getTitular());
        System.out.println("Conta: " + cp.getNumeroConta());
        System.out.println("Saldo inicial: R$ " + cp.getSaldo());

        System.out.println("--- 1. Saque comum de R$ 300,00 ---");
        cp.sacar(300.0);

        System.out.println("--- 2. Saque saldo negativo de R$ 800,00 ---");
        cp.sacar(800.0);

        System.out.println("--- 3. Aplicação de rendimento de 5% ---");
        cp.renderRendimento(0.05);

        System.out.println("Saldo final da Poupança: R$ " + cp.getSaldo());
    }
}

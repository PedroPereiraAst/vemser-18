package task01.exercicio06;

import java.util.ArrayList;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scan = new Scanner(System.in).useLocale(Locale.US);
        ArrayList<Ingresso> ingressos = new ArrayList<>();

        ingressos.add(criarIngresso(scan));
        ingressos.add(criarIngressoVIP(scan));
        ingressos.add(criarIngressoMeia(scan));

        System.out.println("--- RESUMO DOS INGRESSOS ---");
        for (Ingresso i : ingressos) {
            System.out.println("\nEvento: " + i.getNomeEvento());
            System.out.println("Preco Base: R$ " + i.getPrecoBase());
            System.out.println("Preco Final: R$ " + i.calcularPrecoFinal());
        }

        scan.close();
    }

    private static Ingresso criarIngresso(Scanner scan) {
        System.out.println("\n--- Cadastro de Ingresso Comum ---");
        System.out.print("Nome do Evento: ");
        String nomeEvento = scan.nextLine();

        System.out.print("Preco Base: ");
        double precoBase = scan.nextDouble();
        scan.nextLine();

        return new Ingresso(nomeEvento, precoBase);
    }

    private static IngressoVIP criarIngressoVIP(Scanner scan) {
        System.out.println("\n--- Ingresso VIP ---");
        System.out.print("Nome do Evento: ");
        String nomeEvento = scan.nextLine();

        System.out.print("Preco Base: ");
        double precoBase = scan.nextDouble();

        System.out.print("Valor do Camarote: ");
        double valorCamarote = scan.nextDouble();

        System.out.print("Tem Open Bar? (true/false): ");
        boolean temOpenBar = scan.nextBoolean();
        scan.nextLine();

        return new IngressoVIP(nomeEvento, precoBase, valorCamarote, temOpenBar);
    }

    private static IngressoMeia criarIngressoMeia(Scanner scan) {
        System.out.println("\n--- Ingresso Meia ---");
        System.out.print("Nome do Evento: ");
        String nomeEvento = scan.nextLine();

        System.out.print("Preco Base: ");
        double precoBase = scan.nextDouble();

        System.out.print("Percentual de Desconto (ex: 0.5 para 50%): ");
        double percentualDesconto = scan.nextDouble();
        scan.nextLine();

        System.out.print("Documento Comprobatorio: ");
        String doc = scan.nextLine();

        return new IngressoMeia(nomeEvento, precoBase, percentualDesconto, doc);
    }
}

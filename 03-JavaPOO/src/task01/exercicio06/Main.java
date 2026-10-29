package task01.exercicio06;

import java.util.ArrayList;
import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args) {
        Scanner scan = new Scanner(System.in).useLocale(Locale.US);
        ArrayList<Ingresso> ingressos = new ArrayList<>();

        boolean continuar = true;
        while (continuar) {
            System.out.println("\n=== SISTEMA DE VENDA DE INGRESSOS ===");
            System.out.println("1 - Cadastrar Ingresso Comum");
            System.out.println("2 - Cadastrar Ingresso VIP");
            System.out.println("3 - Cadastrar Ingresso Meia-Entrada");
            System.out.println("0 - Finalizar cadastros e ver resumo");
            System.out.print("Escolha uma opcao: ");
            int opcao = scan.nextInt();
            scan.nextLine();

            switch (opcao) {
                case 1:
                    ingressos.add(criarIngresso(scan));
                    break;
                case 2:
                    ingressos.add(criarIngressoVIP(scan));
                    break;
                case 3:
                    ingressos.add(criarIngressoMeia(scan));
                    break;
                case 0:
                    continuar = false;
                    break;
                default:
                    System.out.println("Opcao invalida! Tente novamente.");
            }
        }

        System.out.println("\n=================================");
        System.out.println("      RESUMO DOS INGRESSOS       ");
        System.out.println("=================================");
        for (Ingresso i : ingressos) {
            System.out.println("\nEvento: " + i.getNomeEvento());
            System.out.println("Preco Base: R$ " + i.getPrecoBase());
            System.out.println("Preco Final: R$ " + i.calcularPrecoFinal());
            System.out.println("---------------------------------");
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
        System.out.println("\n--- Cadastro de Ingresso VIP ---");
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
        System.out.println("\n--- Cadastro de Ingresso Meia ---");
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

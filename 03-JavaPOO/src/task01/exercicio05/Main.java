package task01.exercicio05;

import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args){
        Scanner scan = new Scanner(System.in).useLocale(Locale.US);

        Imovel[] portifolio = new Imovel[2];
        portifolio[0] = criarApto(scan);
        portifolio[1] = criarCasa(scan);


        for(Imovel i: portifolio){
            System.out.println("\nImovel: " + i.toString());
            System.out.println(("valor: " + i.calcularValorTotalLocacao()));
        }
    }

    public static Casa criarCasa(Scanner scan){
        System.out.println("--- CADASTRO CASA ---");
        System.out.print("Endereco: ");
        String endereco = scan.nextLine();

        System.out.println("Area da casa (m): ");
        double areaCasa = scan.nextDouble();

        System.out.println("Valor Base de aluguel: ");
        double valor = scan.nextDouble();

        System.out.println("Tamanho do quintal (m): ");
        double tam = scan.nextDouble();

        System.out.println("Tem piscina? (true/false): ");
        boolean piscina = scan.nextBoolean();
        scan.nextLine();

        return new Casa(endereco,areaCasa,valor,tam,piscina);
    }

    public static Apartamento criarApto(Scanner scan){
        System.out.println("--- CADASTRO APARTAMENTO ---");
        System.out.print("Endereco: ");
        String endereco = scan.nextLine();

        System.out.println("Area do apartamento (m): ");
        double areaCasa = scan.nextDouble();

        System.out.println("Valor Base de aluguel: ");
        double valor = scan.nextDouble();

        System.out.println("Numero do andar: ");
        int num = scan.nextInt();

        System.out.println("Valor Condominio: ");
        double cond = scan.nextDouble();
        scan.nextLine();

        return new Apartamento(endereco,areaCasa,valor,num,cond);
    }
}
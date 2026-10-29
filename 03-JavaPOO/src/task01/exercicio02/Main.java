package task01.exercicio02;

import java.util.Locale;
import java.util.Scanner;

public class Main {
    public static void main(String[] args){
        Scanner scan = new Scanner(System.in).useLocale(Locale.US);

        Veiculo[] frota = new Veiculo[2];

        frota[0] = criarCarro(scan);
        frota[1] = criarCaminhao(scan);

        for (Veiculo v : frota) {
            System.out.println("\nVeiculo: " + v.getMarca() + " " + v.getModelo());
            System.out.println("Imposto calculado: R$ " + v.calcularImposto());
        }
    }

    private static Carro criarCarro(Scanner scan) {
        System.out.println("\n--- Cadastro de Carro ---");
        System.out.print("Marca: ");
        String marca = scan.nextLine();

        System.out.print("Modelo: ");
        String modelo = scan.nextLine();

        System.out.print("Ano de fabricação: ");
        int anoFabricado = scan.nextInt();

        System.out.print("Preço base: ");
        double precoBase = scan.nextDouble();

        System.out.print("Quantidade de portas: ");
        int quantidadePortas = scan.nextInt();

        System.out.print("Tem ar-condicionado? (true/false): ");
        boolean temArCondicionado = scan.nextBoolean();
        scan.nextLine();

        return new Carro(marca, modelo, anoFabricado, precoBase, quantidadePortas, temArCondicionado);
    }

    private static Caminhao criarCaminhao(Scanner scan) {
        System.out.println("\n--- Cadastro de Caminhão ---");
        System.out.print("Marca: ");
        String marca = scan.nextLine();

        System.out.print("Modelo: ");
        String modelo = scan.nextLine();

        System.out.print("Ano de fabricação: ");
        int anoFabricado = scan.nextInt();

        System.out.print("Preço base: ");
        double precoBase = scan.nextDouble();

        System.out.print("Capacidade de carga (toneladas): ");
        double capacidadeCarga = scan.nextDouble();

        System.out.print("Quantidade de eixos: ");
        int quantidadeEixos = scan.nextInt();
        scan.nextLine();

        return new Caminhao(marca, modelo, anoFabricado, precoBase, capacidadeCarga, quantidadeEixos);
    }

}

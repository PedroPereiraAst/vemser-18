package task01.exercicio01;

import java.util.ArrayList;
import java.util.List;

public class Main {
    public static void main(String[] args) {
        List<Produto> carrinho = new ArrayList<>();
        carrinho.add(new ProdutoFisico("Livro: Star Wars Manual do Imperio", 269.0, 12.0, 1));
        carrinho.add(new ProdutoDigital("Livro: Star Wars O Caminho Jedi", 256.0, 45, 1.15));
        carrinho.add(new ProdutoPromocional("Livro: Star Wars O Livro dos Sith", 278.0, 15.0));

        for (Produto p : carrinho){
            if ( p instanceof ProdutoDigital digital){
                System.out.println(digital.getNome() + ": " + p.calcularPrecoFinal() + "R$ " + digital.getTamanhoArquivoMB() + "MB");
            } else {
                System.out.println(p.getNome() + ": " + p.calcularPrecoFinal() + "R$");
            }
        }
    }
}

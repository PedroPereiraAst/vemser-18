package task01.exercicio01;

public class ProdutoFisico extends Produto{
    private double peso;
    private double taxaFrete;

    public ProdutoFisico(String nome, double precoBase, double taxaFrete, double peso) {
        super(nome, precoBase);
        this.taxaFrete = taxaFrete;
        this.peso = peso;
    }

    @Override
    public double calcularPrecoFinal(){
        return getPrecoBase() + (peso * taxaFrete);
    }
}

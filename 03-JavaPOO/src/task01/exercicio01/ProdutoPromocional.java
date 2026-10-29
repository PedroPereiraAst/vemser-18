package task01.exercicio01;

public class ProdutoPromocional extends Produto{
    private double porcetagemDesconto;

    public ProdutoPromocional(String nome, double precoBase, double porcetagemDesconto) {
        super(nome, precoBase);
        this.porcetagemDesconto = porcetagemDesconto;
    }

    @Override
    public double calcularPrecoFinal(){
        return getPrecoBase() * (1-(porcetagemDesconto / 100.0));
    }
}

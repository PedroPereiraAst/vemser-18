package task01.exercicio06;

public class IngressoMeia extends Ingresso{
    private String documentoComprobatorio;
    private double percentualDesconto;

    public IngressoMeia(String nomeEvento, double precoBase, double percentualDesconto, String documentoComprobatorio) {
        super(nomeEvento, precoBase);
        this.percentualDesconto = percentualDesconto;
        this.documentoComprobatorio = documentoComprobatorio;
    }

    @Override
    public double calcularPrecoFinal() {
        return getPrecoBase() - (getPrecoBase() * percentualDesconto);
    }
}

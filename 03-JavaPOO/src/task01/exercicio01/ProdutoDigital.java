package task01.exercicio01;

public class ProdutoDigital extends Produto{
    private double tamanhoArquivoMB;
    private double taxaDownload;

    public ProdutoDigital(String nome, double precoBase, double tamanhoArquivoMB, double taxaDownload) {
        super(nome, precoBase);
        this.tamanhoArquivoMB = tamanhoArquivoMB;
        this.taxaDownload = taxaDownload;
    }

    public double getTamanhoArquivoMB() {
        return tamanhoArquivoMB;
    }

    public double getTaxaDownload() {
        return taxaDownload;
    }

    @Override
    public double calcularPrecoFinal(){
        return getPrecoBase() * taxaDownload;
    }
}

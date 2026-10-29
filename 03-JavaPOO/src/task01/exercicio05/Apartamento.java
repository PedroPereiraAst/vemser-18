package task01.exercicio05;

public class Apartamento extends Imovel{
    private int numeroAndar;
    private double valorCondominio;

    public Apartamento(String endereco, double areaTotal, double valorBaseAluguel, int numeroAndar, double valorCondominio) {
        super(endereco, areaTotal, valorBaseAluguel);
        this.numeroAndar = numeroAndar;
        this.valorCondominio = valorCondominio;
    }

    public int getNumeroAndar() {
        return numeroAndar;
    }
    public void setNumeroAndar(int numeroAndar) {
        this.numeroAndar = numeroAndar;
    }

    public double getValorCondominio() {
        return valorCondominio;
    }
    public void setValorCondominio(double valorCondominio) {
        this.valorCondominio = valorCondominio;
    }

    @Override
    public double calcularValorTotalLocacao() {
        return getValorBaseAluguel() + valorCondominio;
    }

    @Override
    public String toString() {
        return "Apartamento";
    }
}

package task01.exercicio05;

public class Apartamento extends Imovel{
    private int numeroAndar;
    private double valorCondominio;

    public Apartamento(int numeroAndar, double valorCondominio) {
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


}

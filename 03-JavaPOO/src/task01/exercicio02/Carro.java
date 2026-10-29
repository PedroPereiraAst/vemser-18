package task01.exercicio02;

public class Carro extends Veiculo{
    private int quantidadePortas;
    private boolean temArCondicionado;

    public Carro(String marca, String modelo, int anoFabricado, double precoBase, int quantidadePortas, boolean temArCondicionado) {
        super(marca, modelo, anoFabricado, precoBase);
        this.quantidadePortas = quantidadePortas;
        this.temArCondicionado = temArCondicionado;
    }

    public int getQuantidadePortas() {
        return quantidadePortas;
    }
    public void setQuantidadePortas(int quantidadePortas) {
        this.quantidadePortas = quantidadePortas;
    }
    public boolean isTemArCondicionado() {
        return temArCondicionado;
    }
    public void setTemArCondicionado(boolean temArCondicionado) {
        this.temArCondicionado = temArCondicionado;
    }

    @Override
    public double calcularImposto(){
        return getPrecoBase() + (getPrecoBase() * 0.45);
    }


}

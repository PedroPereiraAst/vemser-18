package task01.exercicio02;

public class Veiculo {
    private String marca;
    private String modelo;
    private int anoFabricado;
    private double precoBase;

    public Veiculo(String marca, String modelo, int anoFabricado, double precoBase) {
        this.marca = marca;
        this.modelo = modelo;
        this.anoFabricado = anoFabricado;
        this.precoBase = precoBase;
    }

    public String getMarca() {
        return marca;
    }

    public String getModelo() {
        return modelo;
    }

    public int getAnoFabricado() {
        return anoFabricado;
    }

    public double getPrecoBase() {
        return precoBase;
    }

    public double calcularImposto(){
        return precoBase;
    }
}

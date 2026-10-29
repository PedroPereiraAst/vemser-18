package task01.exercicio03;

public class Personagem {
    private String nome;
    private int vida;
    private double nivel;

    public Personagem(String nome, int vida, double nivel) {
        this.nome = nome;
        this.vida = vida;
        this.nivel = nivel;
    }

    public String getNome() {
        return nome;
    }
    public int getVida() {
        return vida;
    }

    public void setVida(int vida) {
        this.vida = vida;
    }

    public double getNivel() {
        return nivel;
    }

    public int receberDano(int dano){
        int v;
        v = vida - dano;
        if (v > 0){
            return vida - dano;
        } else{
            return vida = 0;
        }
    }
}

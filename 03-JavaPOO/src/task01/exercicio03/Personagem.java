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

    public int receberDano(int dano){
        if (dano <= 0) {
            return this.vida;
        }
        int v = this.vida - dano;
        if (v > 0){
            this.vida = v;
            return this.vida;
        } else {
            this.vida = 0;
            return this.vida;
        }
    }

    public int atacar(int dano){
        return dano;
    }
}

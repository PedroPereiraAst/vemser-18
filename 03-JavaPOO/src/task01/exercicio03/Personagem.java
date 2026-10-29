package task01.exercicio03;

public class Personagem {
    private String nome;
    private int vida;
    private double nivel;

    private int receberDano(int dano){
        int v;
        v = vida - dano;
        if (v > 0){
            return vida - dano;
        } else{
            return vida = 0;
        }
    }
}

import { expect } from "chai";
import Múltiplosdetrês from '../múltiplos.js';  
//Utilizando o mocha
describe('Funçâo múltiplos de 3',()=>{
    it('deve retornar true quando for múltiplo de 3',()=>{
        //Utilizando o Chai
        expect(Múltiplosdetrês(3)).to.be.true
        ;
        expect(Múltiplosdetrês(12)).to.be.true;
        expect(Múltiplosdetrês(51)).to.be.true;
    })
    it('deve retornar false quando não for múltiplo de 3',()=>{
        //Utilizando o Chai
        expect(Múltiplosdetrês(17)).to.be.false;
        expect(Múltiplosdetrês(5)).to.be.false;
        expect(Múltiplosdetrês(8)).to.be.false;
    })
});
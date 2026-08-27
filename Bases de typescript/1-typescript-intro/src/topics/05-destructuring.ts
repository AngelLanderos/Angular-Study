//Objetos
interface AudioPayer {
    audioVolume: number,
    songDuration: number,
    song: string,
    details: Details
};

interface Details {
    author: string,
    year: number
}

const audioPlayer: AudioPayer = {
    audioVolume: 90,
    songDuration: 36,
    song: 'Mess',
    details: {
        author: 'Ed Sheran',
        year: 2015
    }
};

const {audioVolume: Volume, details} = audioPlayer;
const {author} = details;

console.log({Volume});
console.log(author)

//Arreglos


const [, , trunks = 'Not found ']: string[] = ['Goku', 'Vegeta','Truks']
console.log(trunks);

//Argumentos
 
export {}
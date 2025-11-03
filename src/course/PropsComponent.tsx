type Props = {
  name: string;
  age: number;
  isStudent: boolean;
};

const PropsComponent = ({ name, age, isStudent }: Props) => {
  return (
    <h2>
      Hello, nama saya {name}, umur saya {age} tahun, dan saya{" "}
      {isStudent ? "mahasiswa" : "bukan mahasiswa"}.
    </h2>
  );
};

export default PropsComponent;

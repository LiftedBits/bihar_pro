import { Bilingual } from "../typography/Bilingual";
import { Divider } from "../motifs/Divider";
import { Button } from "../primitives/Button";

export function ClosingStrip() {
  return (
    <section className="mt-10 px-6 md:px-16 py-12 text-center bg-indigo/[0.05] dark:bg-indigo/[0.10] border-t-2 border-line dark:border-line/40">
      <div className="w-40 mx-auto">
        <Divider motif="diamond" compact />
      </div>
      <div className="mt-4 max-w-2xl mx-auto">
        <Bilingual
          en="Add your piece to the archive."
          hi="अपना अंश जोड़ें"
          size="h1"
          className="text-center"
        />
      </div>
      <div className="mt-6 flex gap-3 justify-center flex-wrap">
        <Button variant="solid">Sign in · प्रवेश</Button>
        <Button variant="outline">A weekly letter</Button>
      </div>
    </section>
  );
}

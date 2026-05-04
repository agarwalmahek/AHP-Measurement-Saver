export default function Footer() {
  return (
    <footer className="bg-deep-brown border-t border-saffron/30 mt-auto">
      <div className="max-w-6xl mx-auto px-4 py-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-cream/60 font-lato">
          <div className="text-center md:text-left">
            <p className="font-playfair text-saffron font-semibold text-sm mb-1">Aakarshan Home Plus</p>
            <p>Maharaja Mansion, Kharkai Link Road, Bistupur - 831001</p>
          </div>
          <div className="text-center">
            <p>GST: 20ABQFA9712L1Z8 &nbsp;|&nbsp; UDYAM: UDYAM-JH-06-0026526</p>
            <p className="mt-1">aakarshanhomeplus.com &nbsp;|&nbsp; aakarshanhomeplus@gmail.com</p>
          </div>
          <div className="text-center md:text-right">
            <p className="text-saffron font-bold text-sm">8986655533</p>
            <p className="text-saffron font-bold text-sm">9334800533</p>
          </div>
        </div>
        <div className="mt-4 border-t border-saffron/20 pt-3 text-center text-[10px] text-cream/40">
          © {new Date().getFullYear()} Aakarshan Home Plus. All rights reserved.
        </div>
      </div>
    </footer>
  );
}

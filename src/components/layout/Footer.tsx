
import { Heart, Github, Linkedin, Mail } from "lucide-react";

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="py-12 border-t border-border/50 bg-secondary/10" >
            <div className="section-container">

                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                <div className="flex items-center gap-2 text-muted-foreground">
                    <span>© {currentYear} Rachit Singh. Built with</span>
                    <Heart className="w-4 h-4 text-primary fill-primary" />
                </div>

                <div className="flex items-center gap-4">
                    <a
                    href="https://github.com/Rachit-Etherion"
                    aria-label="GitHub"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-secondary transition-colors"
                    >
                    <Github className="w-5 h-5 text-muted-foreground hover:text-foreground" />
                    </a>
                    <a
                    href="https://www.linkedin.com/in/etherion/"
                    aria-label="LinkedIn"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 rounded-lg hover:bg-secondary transition-colors"
                    >
                    <Linkedin className="w-5 h-5 text-muted-foreground hover:text-foreground" />
                    </a>
                    <a
                    href="mailto:rachitthakur01@gmail.com"
                    aria-label="Email"
                    className="p-2 rounded-lg hover:bg-secondary transition-colors"
                    >
                    <Mail className="w-5 h-5 text-muted-foreground hover:text-foreground" />
                    </a>
                </div>
                </div>
            </div>
        </footer>
    );
}
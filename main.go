// A dependency-free local preview server. GitHub Pages serves the HTML directly.
package main

import (
	"embed"
	"flag"
	"fmt"
	"io/fs"
	"log"
	"net/http"
	"time"
)

//go:embed *.html assets projects
var website embed.FS

func main() {
	address := flag.String("addr", "127.0.0.1:8080", "local listen address")
	flag.Parse()
	files := http.FileServer(http.FS(website))
	server := &http.Server{
		Addr:              *address,
		ReadHeaderTimeout: 5 * time.Second,
		Handler: http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
			w.Header().Set("X-Content-Type-Options", "nosniff")
			w.Header().Set("Referrer-Policy", "strict-origin-when-cross-origin")
			if r.URL.Path == "/" {
				files.ServeHTTP(w, r)
				return
			}
			// Check the embedded filesystem so missing URLs use the portfolio's 404 page.
			if _, err := fs.Stat(website, r.URL.Path[1:]); err != nil {
				page, _ := website.ReadFile("404.html")
				w.Header().Set("Content-Type", "text/html; charset=utf-8")
				w.WriteHeader(http.StatusNotFound)
				_, _ = w.Write(page)
				return
			}
			files.ServeHTTP(w, r)
		}),
	}
	fmt.Printf("Portfolio preview: http://%s\nPress Ctrl+C to stop.\n", *address)
	log.Fatal(server.ListenAndServe())
}

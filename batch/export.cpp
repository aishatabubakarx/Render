// Linux x86-64. librsvg, cairo and gdk-pixbuf runtime libraries.
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <string>
using P=void*;
extern "C" {
P rsvg_handle_new_from_file(const char*,P*);
int rsvg_handle_render_cairo(P,P);
P cairo_image_surface_create(int,int,int);
P cairo_create(P);
void cairo_scale(P,double,double);
void cairo_surface_flush(P);
unsigned char *cairo_image_surface_get_data(P);
P gdk_pixbuf_new_from_data(unsigned char*,int,int,int,int,int,int,P,P);
int gdk_pixbuf_save(P,const char*,const char*,P*,...);
}
int main(int argc,char**v){
if(argc!=4)return 1;
int w=3840,h=2160; if(atoi(v[3])==2)w=h=3840;else if(atoi(v[3]))std::swap(w,h);
P doc=rsvg_handle_new_from_file(v[1],nullptr);
if(!doc)return 2;
P canvas=cairo_image_surface_create(1,w,h),cr=cairo_create(canvas);
if(!rsvg_handle_render_cairo(doc,cr))return 3;
cairo_surface_flush(canvas);
auto src=cairo_image_surface_get_data(canvas),dst=src;
unsigned state=82551;
for(int i=0;i<w*h;i++,src+=4,dst+=3){
 unsigned char rgb[]={src[2],src[1],src[0]};
 state^=state<<13;state^=state>>17;state^=state<<5;
 int noise=int(state%5)-2;
 for(int c=0;c<3;c++)dst[c]=std::min(255,std::max(0,rgb[c]+noise));
}
P image=gdk_pixbuf_new_from_data(cairo_image_surface_get_data(canvas),0,0,8,w,h,w*3,nullptr,nullptr);
return !gdk_pixbuf_save(image,v[2],"jpeg",nullptr,"quality","98",nullptr);
}

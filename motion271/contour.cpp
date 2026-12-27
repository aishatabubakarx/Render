// Native implementation of the Contour Flow shader, using the same pixel centers and time base.
#include <array>
#include <cmath>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
constexpr int W=3840,H=2160;
using rgb=std::array<float,3>;
const rgb palette[]={{0,.85,1},{.12,.08,1},{1,0,.75},{0,.85,1}},bg={.004,0,.035};
unsigned char tone[3][65536],pixels[H][W][3];
float smooth(float width,float d){
 float f=std::max(0.f,1-d/width);return f*f*(3-2*f);
}
float ns(float x,float y){
 return sinf(x*1.7f+sinf(y*2.3f))*sinf(y*1.9f+sinf(x*1.3f));
}
int main(int argc,char**argv){
 for(int k=0;k<3;k++)for(int j=0;j<65536;j++){
  float v=powf(1-expf(-3.f*j/65535),.8f);
  tone[k][j]=std::lround(255*(v+bg[k]*(1-v)));
 }
 int frames=argc>1?atoi(argv[1]):300;
 for(int f=0;f<frames;f++){
  float u=argc>2?atof(argv[2]):float(f)/frames;
  float a=sinf(u*6.2831853f),b=cosf(u*6.2831853f);
  #pragma omp parallel for schedule(static)
  for(int j=0;j<H;j++){
   float y=(1079.5f-j)/1080;
   for(int i=0;i<W;i++){
    float x=(i-1919.5f)/1080;
    float v=ns(x*1.6f+a*.7f,y*1.6f+b*.7f)+.5f*ns(x*3.1f-b*.5f,y*3.1f-a*.5f);
    float d=fabsf(v*5-floorf(v*5)-.5f),m=.75f*smooth(.09f,d)+.12f*smooth(.3f,d);
    float s=.5f*v+u;s=(s-floorf(s))*3;
    int p=std::min(2,(int)s);s-=p;
    for(int k=0;k<3;k++){
     float c=palette[p][k]*(1-s)+palette[p+1][k]*s;
     pixels[j][i][k]=tone[k][int(65535*m*c+.5f)];
    }
   }
  }
  if(fwrite(pixels,1,sizeof pixels,stdout)!=sizeof pixels)return 1;
 }
}

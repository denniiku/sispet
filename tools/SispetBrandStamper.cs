using System;
using System.IO;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Imaging;
using System.Drawing.Text;
using System.Runtime.InteropServices;

public static class SispetBrandStamper
{
    private static double GetLuma(byte[] buf, int stride, int w, int h, int x, int y)
    {
        if (x < 0) x = 0; else if (x >= w) x = w - 1;
        if (y < 0) y = 0; else if (y >= h) y = h - 1;
        int idx = y * stride + x * 4;
        return 0.114 * buf[idx] + 0.587 * buf[idx + 1] + 0.299 * buf[idx + 2];
    }

    public static double[] MeasureRegion(string filePath, double x1, double x2, double y1, double y2)
    {
        byte[] bytes = File.ReadAllBytes(filePath);
        using (MemoryStream ms = new MemoryStream(bytes))
        using (Bitmap bmp = new Bitmap(ms))
        {
            double rSum = 0, gSum = 0, bSum = 0;
            int cnt = 0;
            for (int xi = 0; xi < 7; xi++)
            {
                for (int yi = 0; yi < 5; yi++)
                {
                    int px = (int)((x1 + (x2 - x1) * (xi / 6.0)) * bmp.Width);
                    int py = (int)((y1 + (y2 - y1) * (yi / 4.0)) * bmp.Height);
                    px = Math.Max(0, Math.Min(bmp.Width - 1, px));
                    py = Math.Max(0, Math.Min(bmp.Height - 1, py));
                    Color c = bmp.GetPixel(px, py);
                    rSum += c.R; gSum += c.G; bSum += c.B;
                    cnt++;
                }
            }
            double r = rSum / cnt;
            double g = gSum / cnt;
            double b = bSum / cnt;
            return new double[] { r, g, b, (r + g + b) / 3.0, bmp.Width, bmp.Height };
        }
    }

    public static void StampSispetOverDiamond(string srcPath, string destPath)
    {
        byte[] raw = File.ReadAllBytes(srcPath);
        int w, h;
        Bitmap work;
        using (MemoryStream ms = new MemoryStream(raw))
        using (Bitmap src = new Bitmap(ms))
        {
            w = src.Width;
            h = src.Height;
            work = new Bitmap(w, h, PixelFormat.Format32bppArgb);
            using (Graphics g0 = Graphics.FromImage(work))
            {
                g0.DrawImage(src, new Rectangle(0, 0, w, h), new Rectangle(0, 0, w, h), GraphicsUnit.Pixel);
            }
        }

        int s = Math.Min(w, h);
        int defCx = w - (int)Math.Round(s * 0.054);
        int defCy = h - (int)Math.Round(s * 0.054);
        int defR  = Math.Max(14, (int)Math.Round(s * 0.029));

        Rectangle fullRect = new Rectangle(0, 0, w, h);
        BitmapData bd = work.LockBits(fullRect, ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
        int stride = bd.Stride;
        byte[] buf = new byte[stride * h];
        Marshal.Copy(bd.Scan0, buf, 0, buf.Length);

        int minM = Math.Max(14, (int)(0.026 * s));
        int maxM = Math.Max(30, (int)(0.115 * s));
        int minR = Math.Max(10, (int)(0.018 * s));
        int maxR = Math.Max(18, (int)(0.046 * s));
        int maxAsym = Math.Max(14, (int)(0.040 * s));

        double bestScore = -1e9;
        int bestCx = defCx, bestCy = defCy, bestR = defR;

        for (int cy = h - maxM; cy <= h - minM; cy += 2)
        {
            int dyE = h - cy;
            for (int cx = w - maxM; cx <= w - minM; cx += 2)
            {
                int dxE = w - cx;
                if (Math.Abs(dxE - dyE) > maxAsym) continue;
                for (int r = minR; r <= maxR; r += 2)
                {
                    if (cx - 2 * r < 2 || cy - 2 * r < 2 || cx + r >= w - 1 || cy + r >= h - 1) continue;
                    double lCenter = GetLuma(buf, stride, w, h, cx, cy);
                    double lArms = (
                        GetLuma(buf, stride, w, h, cx - (int)(r * 0.52), cy) +
                        GetLuma(buf, stride, w, h, cx + (int)(r * 0.52), cy) +
                        GetLuma(buf, stride, w, h, cx, cy - (int)(r * 0.52)) +
                        GetLuma(buf, stride, w, h, cx, cy + (int)(r * 0.52))
                    ) * 0.25;
                    int d = Math.Max(2, (int)(r * 0.62));
                    double lDiag = (
                        GetLuma(buf, stride, w, h, cx - d, cy - d) +
                        GetLuma(buf, stride, w, h, cx + d, cy - d) +
                        GetLuma(buf, stride, w, h, cx - d, cy + d) +
                        GetLuma(buf, stride, w, h, cx + d, cy + d)
                    ) * 0.25;

                    double diff = (0.55 * lCenter + 0.45 * lArms) - lDiag;
                    if (diff > 1.8 && diff > bestScore)
                    {
                        bestScore = diff;
                        bestCx = cx;
                        bestCy = cy;
                        bestR = r;
                    }
                }
            }
        }

        /* Step A: Neutralize any outer vertical/horizontal diamond tips before stamping pill */
        int cleanPad = (int)Math.Ceiling(bestR * 1.65);
        int x0 = Math.Max(2, bestCx - cleanPad);
        int y0 = Math.Max(2, bestCy - cleanPad);
        int x1 = Math.Min(w - 3, bestCx + cleanPad);
        int y1 = Math.Min(h - 3, bestCy + cleanPad);

        double sumR = 0, sumG = 0, sumB = 0;
        int ringCnt = 0;
        for (int py = y0; py <= y1; py++)
        {
            for (int px = x0; px <= x1; px++)
            {
                double dist = Math.Sqrt((px - bestCx) * (px - bestCx) + (py - bestCy) * (py - bestCy)) / (double)bestR;
                if (dist >= 1.25 && dist <= 1.65)
                {
                    int idx = py * stride + px * 4;
                    sumB += buf[idx]; sumG += buf[idx + 1]; sumR += buf[idx + 2];
                    ringCnt++;
                }
            }
        }
        if (ringCnt > 0)
        {
            byte avgB = (byte)Math.Round(sumB / ringCnt);
            byte avgG = (byte)Math.Round(sumG / ringCnt);
            byte avgR = (byte)Math.Round(sumR / ringCnt);
            for (int py = y0; py <= y1; py++)
            {
                for (int px = x0; px <= x1; px++)
                {
                    double u = Math.Abs(px - bestCx) / (double)bestR;
                    double v = Math.Abs(py - bestCy) / (double)bestR;
                    double ast = Math.Pow(u, 0.60) + Math.Pow(v, 0.60);
                    if (ast <= 1.38)
                    {
                        double blend = ast <= 1.05 ? 1.0 : (1.38 - ast) / 0.33;
                        int idx = py * stride + px * 4;
                        buf[idx]     = (byte)Math.Round(blend * avgB + (1.0 - blend) * buf[idx]);
                        buf[idx + 1] = (byte)Math.Round(blend * avgG + (1.0 - blend) * buf[idx + 1]);
                        buf[idx + 2] = (byte)Math.Round(blend * avgR + (1.0 - blend) * buf[idx + 2]);
                    }
                }
            }
        }

        Marshal.Copy(buf, 0, bd.Scan0, buf.Length);
        work.UnlockBits(bd);

        /* Step B: Draw sleek opaque rounded capsule with "sis" (#FF7A00) + "Pet" (#0EA5E9) right over (bestCx, bestCy) */
        using (Graphics g = Graphics.FromImage(work))
        {
            g.SmoothingMode = SmoothingMode.AntiAlias;
            g.TextRenderingHint = TextRenderingHint.ClearTypeGridFit;

            float fontPx = Math.Max(15f, (float)Math.Round(s * 0.0235));
            using (Font font = new Font("Segoe UI", fontPx, FontStyle.Bold, GraphicsUnit.Pixel))
            {
                StringFormat sf = StringFormat.GenericTypographic;
                sf.FormatFlags |= StringFormatFlags.MeasureTrailingSpaces;

                SizeF szSis = g.MeasureString("sis", font, 1000, sf);
                SizeF szPet = g.MeasureString("Pet", font, 1000, sf);
                float textW = szSis.Width + szPet.Width;
                float textH = Math.Max(szSis.Height, szPet.Height);

                float padX = Math.Max(14f, fontPx * 0.82f);
                float padY = Math.Max(8f, fontPx * 0.45f);
                float pillW = Math.Max(textW + padX * 2f, bestR * 3.2f);
                float pillH = Math.Max(textH + padY * 2f, bestR * 2.15f);

                float pillX = bestCx - pillW / 2f;
                float pillY = bestCy - pillH / 2f;
                if (pillX + pillW > w - 10f) pillX = w - 10f - pillW;
                if (pillY + pillH > h - 10f) pillY = h - 10f - pillH;

                using (GraphicsPath path = new GraphicsPath())
                {
                    float rad = pillH;
                    path.AddArc(pillX, pillY, rad, rad, 90f, 180f);
                    path.AddArc(pillX + pillW - rad, pillY, rad, rad, 270f, 180f);
                    path.CloseFigure();

                    using (SolidBrush bgBrush = new SolidBrush(Color.FromArgb(250, 15, 23, 42)))
                    {
                        g.FillPath(bgBrush, path);
                    }
                    using (Pen borderPen = new Pen(Color.FromArgb(120, 148, 163, 184), 1.3f))
                    {
                        g.DrawPath(borderPen, path);
                    }
                }

                float txStart = pillX + (pillW - textW) / 2f;
                float tyStart = pillY + (pillH - textH) / 2f - 0.5f;

                using (SolidBrush sisBrush = new SolidBrush(Color.FromArgb(255, 255, 122, 0)))
                using (SolidBrush petBrush = new SolidBrush(Color.FromArgb(255, 14, 165, 233)))
                {
                    g.DrawString("sis", font, sisBrush, txStart, tyStart, sf);
                    g.DrawString("Pet", font, petBrush, txStart + szSis.Width, tyStart, sf);
                }
            }
        }

        string ext = Path.GetExtension(destPath).ToLowerInvariant();
        string dir = Path.GetDirectoryName(destPath);
        if (!string.IsNullOrEmpty(dir) && !Directory.Exists(dir)) Directory.CreateDirectory(dir);

        if (ext == ".jpg" || ext == ".jpeg")
        {
            ImageCodecInfo jpgEnc = null;
            ImageCodecInfo[] codecs = ImageCodecInfo.GetImageDecoders();
            for (int i = 0; i < codecs.Length; i++)
                if (codecs[i].FormatID == ImageFormat.Jpeg.Guid) { jpgEnc = codecs[i]; break; }
            EncoderParameters ep = new EncoderParameters(1);
            ep.Param[0] = new EncoderParameter(System.Drawing.Imaging.Encoder.Quality, 93L);
            work.Save(destPath, jpgEnc, ep);
        }
        else
        {
            work.Save(destPath, ImageFormat.Png);
        }
        work.Dispose();
    }
}
import Link from "next/link";

import { Eyebrow } from "@/components/brand/eyebrow";
import { Container } from "@/components/layout/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60svh] flex-col justify-center gap-8 py-24">
      <Eyebrow index="404">Not found</Eyebrow>
      <h1 className="font-heading text-5xl tracking-[-0.02em] md:text-7xl">This page does not exist.</h1>
      <div>
        <Button nativeButton={false} render={<Link href="/" />} className="h-11 px-5">
          Return home
        </Button>
      </div>
    </Container>
  );
}
